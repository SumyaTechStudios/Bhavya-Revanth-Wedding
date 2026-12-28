# Bhavya & Revanth · Subhalekha (9 & 10 March 2027)

Interactive 3D Telugu Wedding Invitation built with Three.js, optimized WebP sprites, and mobile-responsive design.

## Production Footprint
- **Total deployed size**: ~2.8 MB (all 12 active 3D sprites are compressed WebP in `assets/sprites/opt/`, plus `assets/audio/wedding-music.mp3` and `assets/art/hero_day.jpg` for Open Graph previews).
- **Zero build step required**: Pure static HTML, CSS, and JS — deploys directly from the root directory (`.`).

## Local Preview
```bash
python -m http.server 8000
# Open http://localhost:8000
```

## Deploy (1-Minute Setup)

### Option 1: Vercel (Recommended)
```bash
npx vercel --prod
```
Uses `vercel.json` (immutable caching & security headers) and `.vercelignore` (excludes raw source assets).

### Option 2: Netlify
Drag-and-drop this folder into [app.netlify.com/drop](https://app.netlify.com/drop) or run:
```bash
npx netlify deploy --prod --dir=.
```
Uses `netlify.toml` and `_headers`.

### Option 3: Cloudflare Pages / GitHub Pages
Push to a GitHub repository (`.gitignore` automatically excludes the ~36 MB of unused raw assets) and connect to Cloudflare Pages or enable GitHub Pages on the root branch (`/`).
