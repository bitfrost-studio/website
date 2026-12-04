# BitFrost Studio Website

Official website of BitFrost Studio, self-hosted at [bitfrost-studio.mrxmrq.de](https://bitfrost-studio.mrxmrq.de).

Built with SvelteKit (TypeScript, `adapter-node`), served from a Docker container on the homelab behind a Cloudflare Tunnel.

## Develop

Requires Node.js 22.17 or newer.

```sh
npm install
npm run dev        # http://localhost:5173
npm run check      # type check
npm run lint       # prettier + eslint
npm run format     # auto-format
```

## Branches

- `main`: release branch. Whatever is on `main` gets deployed.
- `dev`: integration branch. Feature branches are merged here.
- `feature/<name>`: one branch per feature, branched off `dev`, merged back via pull request.

Release: open a pull request from `dev` into `main`.

## Deploy (homelab)

```sh
./deploy.sh
```

Pulls `main`, rebuilds the image and restarts the `bitfrost-web` container. The start page shows the deployed commit and build time.
