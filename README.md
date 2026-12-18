# Priyavarshini V — Interactive Coffee Portfolio

React + TypeScript + Vite + React Three Fiber + Framer Motion.

```bash
npm install
npm run dev
npm run build
```

## How it's built
- `src/components/World.tsx` — one fixed WebGL canvas behind the whole site: a 3D cup that glides between corners as you scroll (and changes drink), a bean field that scatters from your cursor, and drifting steam.
- `src/components/Director.tsx` — reads scroll + pointer, blends the page theme (light / latte / dark roast) between sections.
- `src/components/Spill.tsx` — click anywhere: beans and powder spill over the page.
- `src/App.tsx` — every section is a different toy (sachets, carafe, flavour wheel, menu board, loyalty card, tasting flight, coins, receipt).
- All content lives in `src/data.ts`.

Respects `prefers-reduced-motion`; mobile gets fewer beans and a lighter scene.
