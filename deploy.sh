#!/usr/bin/env bash
# Deploys the current state of origin/main live on the homelab:
# builds a fresh image from main and restarts the bitfrost-web container.
#
# Builds from a clean export of origin/main, so your working copy
# (current branch, uncommitted changes, running `npm run dev`) is not touched.
set -euo pipefail

# Users without Docker access deploy through the server user's clone,
# allowed by a sudo rule for exactly this script (see README).
SERVER_CLONE=/home/server/development/bitfrost-studio
if ! docker info >/dev/null 2>&1; then
	exec sudo -u server "$SERVER_CLONE/deploy.sh"
fi

cd "$(dirname "$0")"

PROJECT=bitfrost-studio
CONTAINER=bitfrost-web

echo "==> Fetching main"
git fetch --quiet origin main
# Keep a clean main checkout (like the server clone) up to date, including this script
if [ "$(git branch --show-current)" = "main" ] && [ -z "$(git status --porcelain)" ]; then
	git merge --quiet --ff-only origin/main
fi
export GIT_COMMIT="$(git rev-parse --short origin/main)"
export BUILD_TIME="$(date -Iseconds)"

SRC="$(mktemp -d)"
trap 'rm -rf "$SRC"' EXIT
git archive origin/main | tar -x -C "$SRC"

echo "==> Building and starting ${GIT_COMMIT}"
docker compose -p "$PROJECT" --project-directory "$SRC" -f "$SRC/docker-compose.yml" up -d --build
docker image prune -f >/dev/null

echo "==> Waiting for ${CONTAINER} to become healthy"
for _ in $(seq 1 30); do
	status="$(docker inspect -f '{{.State.Health.Status}}' "$CONTAINER" 2>/dev/null || echo missing)"
	if [ "$status" = "healthy" ]; then
		echo "==> Live: ${GIT_COMMIT} (built ${BUILD_TIME}) at https://bitfrost-studio.mrxmrq.de"
		exit 0
	fi
	sleep 2
done

echo "!! ${CONTAINER} is not healthy (status: ${status}). Logs:" >&2
docker logs --tail 50 "$CONTAINER" >&2
exit 1
