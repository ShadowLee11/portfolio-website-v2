# Portfolio Website v2 — A D M Tanim Tasnam

Advanced-design portfolio for **A D M Tanim Tasnam** ([@ShadowLee11](https://github.com/ShadowLee11)), Seoul-based full-stack & AI developer. A ground-up redesign of [portfolio-website](https://github.com/ShadowLee11/portfolio-website) — dark premium aesthetic, real 3D, and interactive motion throughout.

## Screenshots

Real captures of the production build (Chrome headless; desktop 1440×900, mobile 390×844). Both captures show the hero from the top of the page — headline first — with the burnt-orange/off-white/black editorial grading, the ghost TANIM outline type, the Inter headline and JetBrains Mono labels, and the interactive Three.js sculpture in its black card.

| Desktop — 1440×900 | Mobile — 390×844 |
| --- | --- |
| <img src="docs/screenshots/home-desktop.png" alt="Portfolio v2 home page on desktop: burnt-orange editorial hero with grid lines, plus markers, ghost TANIM outline type, the uppercase headline and the black card holding the interactive Three.js wireframe torus-knot sculpture" width="720" /> | <img src="docs/screenshots/home-mobile.png" alt="Portfolio v2 home page on mobile: burnt-orange editorial hero from the top of the page with ghost TANIM outline type, the uppercase headline, intro, buttons and the black card with the interactive Three.js torus-knot sculpture" width="300" /> |

## Highlights

- **Interactive 3D hero** (Three.js): wireframe torus-knot core, faceted icosahedron, orbiting shards and a 700-particle field. Drag to spin with inertia, mouse-move parallax, pauses off-screen, respects `prefers-reduced-motion`, capped pixel ratio for performance.
- **Cursor glow** that follows the pointer across the page.
- **3D tilt project cards** with radial hover sheen, flagship section (Redis from scratch, RAG Doc Chatbot, Korean Job Analyzer).
- **All 18 public projects** with live filter + search, animated counters, scroll-triggered reveals, marquee stack strip, terminal demo card.
- Responsive mobile layout, semantic HTML, aria labels, keyboard-focusable filters/search.

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Three.js

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm test        # data integrity tests
```

## Projects showcased

18 repositories under [github.com/ShadowLee11](https://github.com/ShadowLee11), including
[redis-from-scratch](https://github.com/ShadowLee11/redis-from-scratch),
[rag-doc-chatbot](https://github.com/ShadowLee11/rag-doc-chatbot) and
[korean-job-analyzer-extension](https://github.com/ShadowLee11/korean-job-analyzer-extension).

Design inspiration: contemporary Framer/Dribbble portfolio layouts (visual reference only, no assets copied).
