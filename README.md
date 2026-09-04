# NFLG — Green Material Processing & Recycling

A corporate microsite for **Fujian South Highway Machinery Co., Ltd. (NFLG)** — rebuilt from a
"Slam Dunk" 3D basketball-store template into a multi-page English site, keeping the original's
dark + brand-orange visual language, motion feel and custom cursor.

Stack: Vite · React 19 · TypeScript · GSAP · runtime Tailwind (CDN). No 3D engine, no e-commerce.

## Run locally

Prerequisites: Node.js

```bash
npm install
npm run dev        # http://localhost:5173  (port 3000 is taken by a local Grafana container)
```

Production build & preview:

```bash
npm run build
npm run preview    # http://localhost:4173
```

## Structure

```
src/
  content/data.ts      # all English copy, specs, imagery & links (single place to edit content)
  components/          # ui.tsx primitives, Header, Footer, EnquiryModal, CustomCursor
  pages/               # Home · Products · Solutions · About · News · Contact
  App.tsx              # lightweight hash router (#/home, #/products, …)
public/img/            # product & case photos pulled from resource.china.nflg.com
```

Notes: images are local copies from the official NFLG CDN; every "official spec / full story"
link points to the live English site en.nflg.com.
