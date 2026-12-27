# Elevate-Craft

The official static homepage for Elevate-Craft, intended for the elevate-craft.com website. The site uses plain HTML, CSS, and JavaScript; there is no build step or package installation.

## Current Page

`index.html` is the official single-page homepage, with a fixed rotating-word header, the original opening artwork, and a cosmic scroll design with a central energy stream through the purpose, books, ventures, and community sections.

## Project Files

- `index.html` - page structure and content
- `style.css` - all layout, cosmic visuals, and responsive rules
- `script.js` - rotating header words
- `images/` - brand artwork, logos, and book covers used by the page

Keep the relative paths between the HTML, CSS, JavaScript, and `images/` folder intact when moving or uploading the site.

## Preview Locally

Open `index.html` in a browser. Google Fonts, the Three.js-powered simulations, Unsplash imagery, and the books at `books.elevate-craft.com` require an internet connection.

## Maintenance notes

### Homepage publishing and caching

- The live homepage is published by GitHub Pages from the `main` branch and repository root. Keep the `CNAME` file in place for `www.elevate-craft.com`.
- When changing the homepage CSS or its background image, update the cache-busting version in `index.html` and every matching background-image URL in `style.css`. Keep the version consistent so browsers fetch the new files instead of reusing stale cached copies.
- After publishing, check the live site on desktop and mobile. Confirm the stylesheet and background image load; if one browser still shows an older version, try a hard refresh (`Ctrl+Shift+R`) or a private window.

### Future site changes

- Keep HTML, CSS, JavaScript, and image paths together and relative. Preserve URL encoding for spaces and special characters in file names.
- The homepage is static and has no build step. The Mindfulness Cloudflare Pages setup below is a separate build that assembles its own `public` output; don't upload that output over the GitHub Pages source.
- Test responsive layouts and reduced-motion behavior when changing animations or page structure.
- Never put API keys or other secrets in browser-side HTML or JavaScript. Features that need private credentials require a server-side component.

## Optional: Deploy to Cloudflare Pages

For a separate Cloudflare Pages deployment, create a project and use Direct Upload. Upload the site files together, including `index.html`, `style.css`, `script.js`, and the complete `images/` folder. Do not upload only `index.html`; the page depends on those other files.

This is a plain static site, so it does not need a build command. After deployment, check the generated Pages URL and confirm that the page artwork, book covers, and venture logos load. Add `elevate-craft.com` as a custom domain in the Pages project settings when the domain is ready.

For future updates, deploy the changed site files again or connect a Git repository to Cloudflare Pages for automatic deployments.

### Include Elevate-Mindfulness

The Mindfulness experience is built into a static site folder alongside the homepage. From the repository root, run `npm install --prefix Mindfulness` and `npm run build --prefix Mindfulness`. Set the Cloudflare Pages build output directory to `public`; the build assembles the existing homepage and places the built Mindfulness website under `public/Mindfulness/`.

The Mindfulness site uses browser APIs and local storage, so its meditation, breathing, sound, movement, map, offline playback, and acoustic song-composer features run client-side. Google Lyria song generation requires a private server-side API key and is unavailable in this static-only deployment; saved Lyria tracks remain playable in the song library.

## Deploy MaskOff at its subdomain

Deploy `Maskoff/` as a separate Cloudflare Pages project so its files are served from the subdomain root:

- Set the project root directory to `Maskoff`.
- Leave the build command empty and set the build output directory to `.`.
- In the Pages project, add `maskoff.elevate-craft.com` under **Custom domains** and confirm its DNS record is active.

The MaskOff page is plain HTML and CSS and does not need a build step.
