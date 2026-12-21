# Ahamed Sharaf’s portfolio

Source and maintenance files for sharaf.bond, including public résumé delivery and mobile video playback.

[Live site](https://sharaf.bond/)

## What to look at

| Resource | Where it lives |
| --- | --- |
| Portfolio and case studies | [sharaf.bond](https://sharaf.bond/) |
| Public résumé | [Website PDF](https://sharaf.bond/resume.pdf) or [repository copy](Ahamed-Sharaf-Resume.pdf) |
| Content maintenance | [content/](content/); the live site’s CMS is the source of truth |
| Playback and résumé delivery | [edge/](edge/); this is not the full portfolio app |

The notes below describe how the published PDF and video optimizations are maintained.

## Résumé delivery

The existing site and admin run on the Cloudflare Worker named `ahamed-portfolio`. Cloudflare serves the portfolio from that Worker and stores editable content in D1. GitHub hosts the [public résumé](Ahamed-Sharaf-Resume.pdf), which omits the phone number. The [résumé link](https://sharaf.bond/resume.pdf) uses the standalone `ahamed-portfolio-resume` Worker on the résumé path only. It fetches the public PDF from this branch with a five-minute cache. The fallback is the same file bundled as an `application/octet-stream` data module alongside `edge/resume.mjs`. Refresh that module when updating the public PDF.

## Profile content

The December 2026 revision aligns the introduction and work history with LinkedIn, adds two case studies and corrects project dates, links and article content. The CMS remains the source of truth. Editing a file here does not publish CMS changes.

The one-time migration in `content/profile-2026-12.mjs` accepts a CMS content object. Run `node content/verify-profile.mjs /path/to/content.json` against the corresponding export to check the transformation without writing to the site. Keep CMS exports private. Use the admin editor for subsequent revisions.

## Video playback

- `edge/portfolio-performance.mjs` provides lazy poster loading, tap-to-play delivery, and the phone carousel behavior.
- `edge/install-worker.mjs` integrates the module with the deployed Worker and checks that the source anchors match before editing it.
- The `ahamed-portfolio-media` R2 bucket holds generated H.264 MP4s and JPEG previews under `portfolio-web-v1/`. The Worker checks publication status with the existing media authorization logic before serving either format. An upload without a generated MP4 still uses the original file.

The patch targets the existing frontend asset hashes. Recheck those source anchors when rebuilding the frontend and use fresh URLs for any changes to the cached JavaScript.
