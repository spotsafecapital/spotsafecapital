# $CHONK — Premium Utility Token Site

A single-page, premium Web3 site for **$CHONK**, a Solana utility token that unlocks Elliott Wave analysis, premium trade setups, and a private VIP trading community. Static site — no build step, no framework runtime.

## Tech stack

- HTML5
- Tailwind CSS (via CDN, configured inline in `index.html`)
- Vanilla JavaScript (`assets/js/app.js`)
- Custom CSS for glassmorphism, gold/blue gradients, and scroll-reveal animations (`assets/css/style.css`)

## Structure

- `index.html` — hero, utility, how-it-works, preview analysis, trading dashboard, tokenomics, roadmap, whitepaper, FAQ, community, footer
- `assets/css/style.css` — glass panels, glow effects, button styles, wave-timeline, reveal-on-scroll transitions
- `assets/js/app.js` — nav scroll state, mobile menu, copy-to-clipboard for the contract address, animated tokenomics donut chart (Canvas), FAQ accordion, IntersectionObserver-driven scroll reveals
- `assets/images/` — logo
- `assets/logos/` — DEX and analytics platform icons

## Running locally

```bash
npx serve .
```

or with the Netlify CLI:

```bash
netlify dev
```

## Notes

- Telegram, Discord, and X links point to the official CHONK community channels and open in a new tab.
- The design system: dark ink background (#070a10), glassmorphism panels, gold (#fbbf24) primary accent, blue (#3d78f7) secondary accent, Space Grotesk/Inter/IBM Plex Mono type system, and an Elliott Wave motif (numbered wave pivots 1–5, A–B–C) used as the page's signature visual element in the hero, how-it-works timeline, and analysis preview.
