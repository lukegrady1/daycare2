# Little Compass Early Learning

A multi-page marketing site for an early learning center. Editorial, modern, and slightly cinematic — built to convert vetting parents into tour bookings. See [DESIGN.md](./DESIGN.md) for the full design specification.

![Hero section — “A quieter kind of preschool.”](./hero-section.png)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- **Next.js 16** (App Router, Turbopack) · **React 19** · **TypeScript**
- **Tailwind CSS 4** with `@theme` design tokens (forest / bone / persimmon palette)
- **next/font**: Cormorant Garamond (display + italic), Inter (body), JetBrains Mono (editorial detail)
- **react-hook-form** + **zod** for the multi-step tour form
- **framer-motion** available for refined motion work

## Routes

```
/                    Home
/about               About
/programs            Programs overview
/programs/[slug]     Infants · Toddlers · Preschool · Pre-K
/staff               The Team
/curriculum          Our approach
/a-day               A day in the life
/tuition             Tuition
/tour                Schedule a tour (multi-step form)
/faq                 FAQ
/blog                The Journal
/contact             Contact
```

All pages are statically generated.

## Project layout

```
src/
├── app/             Next.js App Router pages
├── components/      SiteNav · SiteFooter · PageHero · TourForm · ui primitives
└── lib/             Photos + programs data
```

## Photography

`src/lib/photos.ts` uses Unsplash URLs as placeholders. Swap with `/public` assets when real photography is delivered.

## Scripts

```bash
npm run dev      # Local dev server
npm run build    # Production build
npm run start    # Serve the production build
npm run lint     # ESLint
```
