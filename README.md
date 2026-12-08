# University of Aberdeen Mumbai – Figma to HTML

Static HTML5 / CSS3 / vanilla JS. No frameworks, no jQuery, no icon libraries.

## Pages
- `index.html` – homepage (13 sections)
- `apply.html` – application form (frontend validation only, no server)

## Structure
- `assets/css/style.css` – base + components (mobile-first); `responsive.css` – min-width breakpoints (768 / 1024 / 1280)
- `assets/css/minified/style.min.css` – production CSS used by the pages (style + responsive combined)
- `assets/js/main.js` (menu, video), `slider.js` (hero), `form.js` (validation)

## Replacing the placeholder images
Every image is a placeholder named for its slot, with a full size and a `-sm` size (half width) in `assets/images/`.
Export from Figma as WebP at the size printed on the placeholder, keep the same file names, and the `srcset`/`width`/`height` attributes already match.
Then update the `alt` text if the real photo differs. Replace `logo-aberdeen-mumbai.svg` with the official logo.
Video: put an embeddable URL in `data-video-src` on the `.video` element in `index.html`.

## Image loading
Only `hero-1` uses `loading="eager"` + `fetchpriority="high"`. Hero slides 2–3 and everything below the fold use `loading="lazy"`.

## Rebuild minified CSS
Concatenate `style.css` + `responsive.css`, strip comments/whitespace (any minifier works, e.g. `npx clean-css-cli`).

## Notes
- The Figma form design was not in the supplied screens; the form fields are a standard layout. Programme/intake options are placeholders.
- Nothing is submitted anywhere. Do not describe the form as connected to the university.
