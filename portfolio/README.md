# Arham Kachhara — Personal Portfolio

A personal portfolio website built to showcase who I am — builder, poet, artist, explorer. Clean dark aesthetic, editorial image layouts, and real content.

Live at: [arhamkachhara.vercel.app](https://arhamkachhara.vercel.app) *(update with your actual URL)*

## What's inside

- **Hero** — intro with a staggered 3-image grid
- **About** — a bit about me with overlapping photo layout
- **Paintings** — 8 original artworks, hidden behind a tap-to-reveal interaction
- **Poems** — 10 original poems in a tabbed reader with a cinematic banner
- **Projects** — Mission Sakhi, DigitalTwinAI, EventBrite
- **Instagram** — links to [@arhamsperspectives](https://www.instagram.com/arhamsperspectives)

## Stack

- [Next.js 16](https://nextjs.org) — App Router
- [Tailwind CSS v4](https://tailwindcss.com)
- [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) + Inter — via `next/font`
- TypeScript
- Deployed on Vercel

## Running locally

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
portfolio/
├── app/
│   ├── layout.tsx       # fonts, metadata
│   ├── page.tsx         # page composition
│   └── globals.css      # theme, animations
├── components/
│   ├── Nav.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Paintings.tsx
│   ├── Poems.tsx
│   ├── Projects.tsx
│   └── Instagram.tsx
├── lib/
│   ├── data.ts          # poems, projects, image paths
│   └── hooks.ts         # useParallax, useReveal
└── public/
    ├── Me/              # personal photos (me-1 to me-11)
    └── Paintings/       # artwork (paint-1 to paint-8)
```

## Deployment

Push to GitHub and connect to [Vercel](https://vercel.com). It picks up Next.js automatically — no config needed.
