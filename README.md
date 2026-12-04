# BitFrost Studio Website

Official website of BitFrost Studio, self-hosted at [bitfrost-studio.mrxmrq.de](https://bitfrost-studio.mrxmrq.de).

Built with SvelteKit (TypeScript, `adapter-node`), served from a Docker container on the homelab behind a Cloudflare Tunnel.

## Develop

Requires Node.js 22.17 or newer. Clone the repo on the homelab (in your own home directory) or locally:

```sh
git clone https://github.com/bitfrost-studio/website.git
cd website
npm install
npm run dev -- --host   # dev server with hot reload, http://<host>:5173
```

Working remotely over SSH, you can also skip `--host` and forward the port instead:
`ssh -L 5173:localhost:5173 <user>@<homelab>`, then open http://localhost:5173.

```sh
npm run check    # type check
npm run lint     # prettier + eslint
npm run format   # auto-format
```

## Branches

- `main`: release branch. Whatever is on `main` gets deployed.
- `dev`: default branch. Feature branches are merged here.
- `feature/<name>`: one branch per feature, branched off `dev`, merged back via pull request.

Every merge into `dev` or `main` needs a pull request with one approval.
Release: open a pull request from `dev` into `main`.

## Deploy (homelab)

After a release is merged into `main`, run on the homelab:

```sh
npm run deploy   # or ./deploy.sh
```

It builds a fresh Docker image from `origin/main`, restarts the `bitfrost-web` container and waits until it is healthy.
It always deploys `main`, never your local branch or uncommitted changes, so it is safe to run from your dev clone.
The start page shows the deployed commit and build time.

Users without Docker access deploy through the `server` user's clone. This needs a one-time sudo rule on the homelab:

```text
# /etc/sudoers.d/bitfrost-deploy (edit with: sudo visudo -f /etc/sudoers.d/bitfrost-deploy)
<user> ALL=(server) NOPASSWD: /home/server/development/bitfrost-studio/deploy.sh
```
