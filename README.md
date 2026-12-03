# Nivas M — Portfolio

Portfolio of **Nivas M**, graphic designer: social media design, logo and brand identity, packaging and photography.

The site sits on top of a live, real-time 3D Manhattan ([Slop New York](https://github.com/mrdoob/slop-newyork) by mrdoob, three.js + WebGPU). The city flies an aerial camera behind every page; **Drive through my city** hands the screen over so visitors can walk, drive, cycle or fly around, and **Back to portfolio** (or `P`) returns.

## Stack

- Next.js 15 (App Router, static export), React 19, TypeScript
- [Motion](https://motion.dev) for animation, [Lenis](https://lenis.darkroom.engineering) for smooth scrolling
- The city in `public/city/` (three.js WebGPURenderer + TSL), embedded as a fixed iframe

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## Edit content

All projects, images and resume details live in [`src/lib/data.ts`](src/lib/data.ts). Project pages (`/work/<slug>`) are generated from it.

## Structure

```
src/app/page.tsx              home: hero, work, about, contact
src/app/work/[slug]/page.tsx  project pages
src/components/City.tsx       city iframe + explore/back state
public/city/                  Slop New York simulation
public/city/js/bridge.js      postMessage bridge between page and city
```

## Credits

City simulation: [Slop New York](https://github.com/mrdoob/slop-newyork) (MIT). Geographic data: NYC Open Data, MTA and © OpenStreetMap contributors (ODbL). Artwork © Nivas M.
