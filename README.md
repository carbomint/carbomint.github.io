# carbomint.github.io

A handmade, 1990s-inspired personal portfolio built with plain HTML, CSS, and JavaScript for GitHub Pages.

## Files

- `index.html` — homepage, live GitHub repository stats, and Discord presence
- `portfolio.html` — selected projects
- `posts.html` — post archive
- `style.css` — shared visual system, animated geometry, responsive layout, and supplied animated cursor
- `retro-ui.js` — synthesised 8-bit click sound and the sound on/off control
- `favicon.svg` — geometric site icon
- `config.js` — site identity and Discord user ID
- `idk.js` — Discord presence loader
- `discord-styles.css` — original Discord status component styles, refined by the shared stylesheet
- `safety.js` — existing browser interaction script

## Retro interface sound

The short click is synthesised with the browser's Web Audio API; no external audio file or third-party service is required. Sound is enabled by default after a user gesture and can be switched off with the `SOUND: ON/OFF` control in the navigation. The preference is saved locally in the browser where storage is available.

## Publish with GitHub Pages

1. Extract the ZIP.
2. Open the `carbomint.github.io-main` folder.
3. Keep the files together in the repository root (the same folder as `index.html`).
4. Commit and push the changes to the `main` branch of `carbomint/carbomint.github.io`.
5. In GitHub, open **Settings → Pages** and confirm the site is deployed from the `main` branch and `/ (root)`.

The Discord status card uses the Discord ID in `config.js` and the public Lanyard API. The GitHub card uses the public GitHub repository API. Both features require an internet connection and may be temporarily unavailable if their APIs are down or rate-limited.

## Editing

Most visual changes are in `style.css`. Project descriptions and links are edited directly in `index.html` and `portfolio.html`. Post entries are in `posts.html`.

## Design inspiration and credits

The geometric layout and experimental CSS are inspired by Ashley Blewer's personal website: https://ashleyblewer.com/. The original site's public source repository is https://github.com/ablwr/ashleyblewer_com. This project has its own HTML, CSS, content, and implementation.

The animated cursor style is adapted from [Ludwig's Turquoise Cones cursor set](https://www.rw-designer.com/cursor-set/ludwigs-turquoise-cones).

## Hidden city page

The homepage contains a small Ho Chi Minh City easter egg. Click the tiny star in the top-right tagline five times, or type `saigon` while on the homepage, to reveal the link to `saigon.html`. The city page is a standalone personal digital postcard with an original SVG skyline illustration, a time-of-day lighting switch and links to official tourism references. The concept of a standalone city microsite is credited to [las-pinas.com](https://las-pinas.com/); the Ho Chi Minh City page itself is an original interpretation.

## Interface sound

The `SOUND: ON/OFF` switch controls short, synthesised 8-bit interface clicks. It uses the Web Audio API (no audio file or external service) and remembers the preference in local browser storage.
