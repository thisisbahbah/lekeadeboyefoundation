# AGENTS.md

## Project Overview

Official website for the Leke Adeboye Foundation (LAF), a faith-driven Nigerian nonprofit. Built with TanStack Start, prerendered to static HTML, and deployed on Vercel from `main` (https://www.lekeadeboyefoundation.org).

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (SSR) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + CSS custom properties |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Vercel (`vercel.json`, output `dist/client`) |

## Directory Structure

```
public/
  assets/           # Real photo assets (founder, maternity, school, outreach, dev center)
  favicon.ico
src/
  components/
    Header.tsx      # Sticky nav with dropdowns, mobile drawer, floating donate btn
    Footer.tsx      # 4-col footer with bank details, social icons, copyright
    ui.tsx          # Shared Reveal, SectionLabel, PageHero, L (internal link), CopyBtn, MailForm
    Gallery.tsx     # Filterable photo grid with lightbox
  data/             # site.ts (email, bank details, projects), gallery.ts (photos and alt text)
  lib/seo.ts        # Per-page title, description, social card, canonical
  routes/
    __root.tsx      # Root shell: meta, Google Fonts, JSON-LD, viewport
    index.tsx       # Homepage: hero collage, stats, story, pillars, projects, countdown, campaign, quotes
    about.tsx       # About: story, vision/mission cards, founder note, timeline
    programs.tsx    # Programs: sticky sidebar, 8 programme sections
    projects.tsx    # Projects: filterable masonry grid, capital campaign banner
    get-involved.tsx # Donate/Partner/Volunteer/Prayer with forms
    conference.tsx  # Kingsmen and Kingsladies Conference 2026 recap and photo gallery
    media.tsx       # News, photo gallery, impact reports
    privacy.tsx, terms.tsx
    contact.tsx     # Split layout: form + info panel
  styles.css        # Tailwind + CSS custom properties + scroll animations
  router.tsx        # Router factory using auto-generated routeTree
```

## Brand System

CSS custom properties in `styles.css`:

- `--laf-navy: #0A1929` — primary brand, headers
- `--laf-gold: #C5A028` — primary accent, CTAs, stat highlights
- `--laf-gold-light: #E8C84B` — hover states, gold text on navy
- `--laf-gold-deep: #7A5F0C` — gold text on light backgrounds (contrast)
- `--laf-cream: #FAF7F0` — section backgrounds
- `--laf-white: #FFFFFF` — cards, surfaces
- `--laf-text: #1A1A2E` — body copy
- `--laf-muted: #596070` — secondary text
- `--laf-border: #E5E2D8` — dividers

**Fonts:** Cormorant Garamond (display/headings), DM Sans (body), Cormorant SC (labels) — self-hosted via Fontsource, imported in `__root.tsx`.

**Font classes:** `.font-display` (Cormorant Garamond), `.font-sc` (Cormorant SC).

## Conventions

- All brand colors use inline `style` props, not Tailwind color utilities, to prevent purge issues.
- `reveal` + `visible` CSS classes with IntersectionObserver for scroll-triggered fade-up animations.
- `card-hover` CSS class for consistent hover lift effect.
- No external state management — all local React hooks.
- There is no server. Forms use `MailForm`, which opens the visitor's email app with the message prepared. Never show a "sent" message the site cannot guarantee.
- New routes must be added to `pages` in `vite.config.ts` and to `public/sitemap.xml`.
- Never use em dashes in copy (client directive).
- RC number intentionally omitted from footer (pending).

## Key Assets

- `public/assets/founder.jpeg` — Founder photo for About page
- `public/assets/maternity-01/03/04.jpeg` — Maternity renovation photos
- `public/assets/sogunle-01/02.jpg` — School initiative photos
- `public/assets/lightup-01/02/04.jpeg` — LightUp / Jesus in the Park photos
- `public/assets/laf-dev-center.png` — Youth Development Centre image

## Key External Links

- Conference site: https://kmklc.org (HTTPS certificate is broken, so it is not linked)
- Conference: Kingsmen and Kingsladies 2026, July 9–11, "Who The Crown Fits", ₦50,000, 100 spaces

## Bank Details

PremiumTrust Bank | Leke Adeboye Foundation | NGN: 0040217552 | GBP: 30085522

## Development Commands

```bash
npm run dev    # Dev server on :3000
npm run build  # Production build
```
