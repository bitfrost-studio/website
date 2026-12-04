#!/usr/bin/env bash
# Deploys the current main branch on the homelab: pull, rebuild, restart.
set -euo pipefail
cd "$(dirname "$0")"

git fetch origin main
git checkout main
git pull --ff-only origin main

export GIT_COMMIT="$(git rev-parse --short HEAD)"
export BUILD_TIME="$(date -Iseconds)"

docker compose up -d --build
docker image prune -f >/dev/null

echo "Deployed ${GIT_COMMIT} at ${BUILD_TIME}"
