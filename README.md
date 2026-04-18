# Lumina MUD — Marketing Site

Public-facing marketing site for [Lumina MUD](https://www.luminamud.com) — a text-based dark fantasy multiplayer role-playing game.

The game client lives at [play.luminamud.com](https://play.luminamud.com). This repository only contains the landing page.

## Stack

- [Vite](https://vitejs.dev/) — build and dev server
- TypeScript (strict) — progressive enhancement script
- ESLint 9 (flat config, type-checked) + Prettier
- Deployed to Netlify

## Scripts

```bash
npm install
npm run dev          # start dev server
npm run build        # typecheck + production build to dist/
npm run preview      # preview the production build
npm run lint         # lint .ts files
npm run format       # run Prettier over the tree
```

## Structure

```
index.html             # entry — references /src/main.ts
public/
  favicon.svg
  assets/              # images served verbatim from /assets/*
src/
  main.ts              # embers, parallax, play-link wiring
  styles/
    tokens.css         # colors, type, radii, shadows
    base.css           # base typography
    site.css           # layout and components
```

## Design system

The brand (colors, type, imagery rules, voice and tone) comes from
`D:\vhrazul\Lumina MUD Design System\`. Keep visual decisions consistent with that source.
