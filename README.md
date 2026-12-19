# Chidinma Samson — Portfolio

Portfolio site for Chidinma Samson, product designer and design lead in healthtech.

## Pages

- `index.html` — home: hero, selected work, UI shots marquee, how I work, kind words
- `work.html` — all work
- `about.html` — about me
- `cs-*.html` — case studies (claims, consultation, inpatient, Insura360, pricing), content in `cs-data.js`
- `game.html` — mini game

## Structure

- `styles.css`, `site.js` — shared styles, nav, footer, theme
- `home.js` — home page behaviour
- `cs.css`, `cs.js`, `cs-data.js` — case study template and data
- `assets/` — images and walkthrough videos

Plain static HTML, CSS and JS; no build step. GSAP and Lenis load from a CDN.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
