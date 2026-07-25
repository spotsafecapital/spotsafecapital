# AGENTS.md

## Project

Single-page static site for $CHONK, a Solana utility token that unlocks Elliott Wave analysis and VIP trading community access. No backend, no build tooling, no framework — plain HTML/CSS/JS served as static files by Netlify.

## Architecture

- `index.html` contains every section in document order, matching the site nav (Home, Utility, How It Works, Analysis, Dashboard, Tokenomics, Roadmap, Whitepaper, FAQ, Community). Sections are identified by `id` attributes that the nav links and JS scroll-spy target directly.
- Tailwind is loaded via the CDN `<script>` (not a build-time dependency) with a small `tailwind.config` inline in the `<head>` for the custom color palette (`gold` scale, `blue` scale, `ink`, `panel`) and font families (Space Grotesk / Inter / IBM Plex Mono).
- `assets/css/style.css` holds everything Tailwind utility classes can't express cleanly: glassmorphism (`.glass-panel`, `.glass-badge`), gradient buttons, glow effects, the wave-timeline used in How It Works and Roadmap, the scroll-reveal transition classes (`.reveal-up`, `.reveal-pop`, toggled by `.in-view`), and the FAQ accordion open/close transition.
- `assets/js/app.js` is a single IIFE, no modules/bundler. It owns:
  - Content data arrays (`FAQS`, `TOKENOMICS`) rendered into the DOM at runtime — edit these arrays to change copy rather than editing HTML in those sections.
  - The tokenomics donut chart, drawn on a `<canvas>` with vanilla Canvas 2D arcs (no chart library), animated once when scrolled into view.
  - Nav scroll-spy, mobile menu toggle, copy-to-clipboard for the contract address, and the global `IntersectionObserver` used for scroll-reveal animations.
  - The hero and Preview Analysis Elliott Wave charts are static inline SVG in `index.html`, not JS-generated.

## Conventions

- Keep new sections consistent with existing utility classes (`section-title`, `eyebrow`, `glass-panel`, `feature-card`, `reveal-up`) rather than inventing new one-off styles.
- Any content that repeats across the page (Telegram/Discord/X links) must stay pointed at the official URLs already used throughout `index.html`: `https://t.me/chonkj39`, `https://discord.gg/X9cCQRpAs`, `https://x.com/chonkj39`. All external links use `target="_blank" rel="noopener noreferrer"`.
- Images live in `assets/images/`; reference them with root-relative paths (`/assets/images/...`).

## Non-obvious decisions

- No JS framework or bundler was used because the brief explicitly asked for HTML5 + Tailwind + vanilla JS, and the page has no interactive state that needs one.
- The tokenomics chart is hand-drawn on Canvas instead of pulling in a charting library, to keep the page dependency-free and fast-loading.
