# Nivas M — Portfolio

Portfolio of **Nivas M**, graphic designer: social media design, logo and brand identity, packaging and photography.

A single scroll-driven page:

- **Hero:** the name splits apart while a photo grows from a small card to full screen
- **Intro:** the statement lights up word by word as you scroll
- **Work:** a pinned rail that moves sideways through the projects (a vertical list on phones)
- **More work:** two rows of images sliding in opposite directions
- **Services:** cards that stick and stack on top of each other
- **About:** tools, certificate, languages, and an education timeline that draws itself
- **Contact:** a headline that grows into place, plus email (click to copy), phone and Behance

Each project has its own page (`/work/<slug>`) with a parallax cover and a full-screen gallery.

## Stack

Next.js 15 (App Router, static export), React 19, TypeScript, [Motion](https://motion.dev) for scroll animation, [Lenis](https://lenis.darkroom.engineering) for smooth scrolling.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## Edit content

All projects, images and resume details live in [`src/lib/data.ts`](src/lib/data.ts). Project pages are generated from it.

Artwork © Nivas M.
