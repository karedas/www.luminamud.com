# Lumina MUD — Marketing Site

Public-facing marketing site for [Lumina MUD](https://www.luminamud.com) — a text-based dark fantasy multiplayer role-playing game.

The game client lives at [play.luminamud.com](https://play.luminamud.com). This repository only contains the landing page.

All “Accedi” links open the dedicated game site. The former local login page and its assets have been removed; old `/login` URLs redirect to the game site through Netlify.

## Stack

- [Vite](https://vitejs.dev/) — build and dev server
- TypeScript (strict) — progressive enhancement script
- [Biome](https://biomejs.dev/) — linter + formatter
- pnpm — package manager
- Deployed to Netlify

## Scripts

```bash
pnpm install
pnpm dev            # start dev server
pnpm build          # typecheck + production build to dist/
pnpm preview        # preview the production build
pnpm lint           # lint (Biome)
pnpm format         # format (Biome, writes changes)
pnpm check          # lint + format + apply safe fixes
pnpm ci             # CI-safe check (no writes, non-zero exit on issues)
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
