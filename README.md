# paulnixon.in

Portfolio for Nixon Paul, software engineer in Gurugram. A one-page site plus a CodexIQ case study.

**Live site:** [paulnixon.in](https://www.paulnixon.in)

**CodexIQ, live:** [codexiq.paulnixon.in](https://codexiq.paulnixon.in/)

![paulnixon.in hero](docs/screenshots/hero.webp)

## About

This is the source of [paulnixon.in](https://www.paulnixon.in), the personal site of Nixon Paul, a full-stack developer and AI builder who works on SaaS products. The site puts the work first: six selected projects, each with a small interactive demo you can try on the page, then smaller side builds, experience and the tools used across them. It ends with a way to get in touch and a link to the resume.

## Features

- **Selected work:** sticky, stacked project cards for DEAD AIR, CodexIQ, DentalOS, Polify, NotchPrompt and GitHub AI Interview Practice. Each card has a live demo built from sample data (question a suspect, ask a repo a question, walk a patient journey, size an order, run a teleprompter, replay an interview).
- **More builds:** a scrolling strip of smaller projects, each linking to its repository.
- **Experience:** roles, education and certification.
- **Toolkit:** tools grouped by area, each showing the projects it was used in.
- **CodexIQ case study** at `/work/codexiq`, with a link to the deployed app at [codexiq.paulnixon.in](https://codexiq.paulnixon.in/).
- **Navigation** that docks into a centered pill on scroll, plus a drop-down menu on small screens.
- Respects reduced-motion settings (`lib/useReducedMotion.ts`).
- Every route is static, with a generated Open Graph image (`app/opengraph-image.tsx`) and structured data for search engines.

## Tech stack

- Next.js 16 (App Router, every route static), TypeScript strict, Tailwind CSS v4 plus `app/components.css`
- Mona Sans variable (width and weight axes) via `next/font`
- No animation libraries: CSS transitions plus one shared rAF scroll loop (`lib/useRafScroll.ts`)
- Content lives in typed files under `content/`
- Deployed on Vercel, with Vercel Analytics
- Icons from `simple-icons`, built with Bun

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

## Screenshots

Taken from the live site at a 1440 px wide desktop window and a 500 px wide mobile window.

### Selected work

| | |
|---|---|
| ![DEAD AIR card](docs/screenshots/work-dead-air.webp) | ![DentalOS card](docs/screenshots/work-dentalos.webp) |
| ![Polify card](docs/screenshots/work-polify.webp) | ![NotchPrompt card](docs/screenshots/work-notchprompt.webp) |
| ![GitHub AI Interview Practice card](docs/screenshots/work-interview-practice.webp) | ![CodexIQ case study](docs/screenshots/case-study-codexiq.webp) |

### More builds, experience, toolkit and contact

| | |
|---|---|
| ![More builds](docs/screenshots/more-builds.webp) | ![Experience](docs/screenshots/experience.webp) |
| ![Toolkit](docs/screenshots/toolkit.webp) | ![Say hi](docs/screenshots/contact.webp) |

### Mobile

<p>
  <img src="docs/screenshots/mobile-hero.webp" alt="Mobile hero" width="280">
  <img src="docs/screenshots/mobile-menu.webp" alt="Mobile menu" width="280">
</p>
