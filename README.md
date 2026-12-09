# paulnixon.in

Portfolio for Nixon Paul, software engineer in Gurugram. A one-page site plus a CodexIQ case study.

- Next.js 16 (App Router, every route static), TypeScript strict, Tailwind CSS v4 plus `app/components.css`
- Mona Sans variable (width and weight axes) via `next/font`
- No animation libraries: CSS transitions plus one shared rAF scroll loop (`lib/useRafScroll.ts`)
- Content lives in typed files under `content/`

## Commands

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # static production build
bun run start
bun run lint
```

## Portrait

`node scripts/make-portrait.mjs path/to/photo.jpg` rebuilds the three portrait files in `public/portrait/`.
