# Sharaf portfolio media performance

This repository tracks the mobile playback update for [sharaf.bond](https://sharaf.bond/). The existing site and admin run on the Cloudflare Worker named `ahamed-portfolio`. This repository contains the performance patch for that Worker. Cloudflare receives the deployment directly.

- `edge/portfolio-performance.mjs` provides lazy poster loading, tap-to-play delivery, and the phone carousel behavior.
- `edge/install-worker.mjs` integrates the module with the deployed Worker and checks that the source anchors match before editing it.
- The `ahamed-portfolio-media` R2 bucket holds generated H.264 MP4s and JPEG previews under `portfolio-web-v1/`. The Worker checks publication status with the existing media authorization logic before serving either format. An upload without a generated MP4 still uses the original file.

The patch targets the existing frontend asset hashes. Recheck those source anchors when rebuilding the frontend and use fresh URLs for any changes to the cached JavaScript.
