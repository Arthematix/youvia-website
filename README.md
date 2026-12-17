# youvia.app

The Youvia website. Plain HTML, CSS and JavaScript with no build step.

- `index.html`: home page, the story of what Youvia does for your life
- `how-it-works/`: directions, the daily plan, stages and progress
- `privacy/`, `support/`: the pages the App Store listing links to
- `assets/site.js`: on launch day, paste the App Store link into `APP_STORE_URL`; the App Store badges start working and "Coming soon" goes away
- `assets/img/app-store.svg`: Apple's official badge, used unchanged
- `assets/img/iphone.webp`: the iPhone frame with a see-through screen, laid over every `screen-*.webp` (804 x 1748)

After changing `site.css` or `site.js`, run `sh version.sh` before publishing, so visitors never get a new page with an old style file.

Preview locally with `python3 -m http.server 4173`.
