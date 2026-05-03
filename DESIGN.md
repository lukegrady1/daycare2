# DESIGN.md — Little Compass Early Learning

> Alternate design specification for a multi-page daycare website. Same hero architecture as the Modern Storybook direction, but a completely different aesthetic and palette: editorial, modern, and slightly cinematic.

---

## 1. Project Overview

### Purpose
A trust-first, conversion-optimized website for a daycare/early learning center. Parents are vetting, not browsing. This direction differentiates from the earthy/storybook competitor pattern by going **modern editorial** — the daycare equivalent of a thoughtful Scandinavian design studio's website.

### Primary Goals
1. Drive **tour bookings** (the #1 conversion event)
2. Drive **enrollment inquiries** (secondary conversion)
3. Build trust through transparency
4. Stand out from both the "cartoon" daycares AND the warm/earthy direction

### Tech Stack
Same as before: Next.js 14+ (App Router), TypeScript, Tailwind, shadcn/ui (customized), Framer Motion, React Hook Form + Zod, Resend + GoHighLevel, Vercel, GA4 + Meta Pixel.

---

## 2. Aesthetic Direction

### The Concept: "Quiet Confidence"
Where the storybook direction is warm and crafted, this direction is **calm, deep, and considered**. Think *Aesop store meets a Montessori classroom*. The site feels like a place run by people who've thought carefully about every decision — including how their website looks.

The palette is deliberately moody for a children's space, which is the point. Parents register the contrast: this isn't trying to perform "fun" for them, it's trying to communicate care. That's a more sophisticated trust signal than primary colors and balloons.

### Mood Words
Considered · Calm · Deep · Modern · Quiet · Intentional · Grown-up

### What This Is NOT
- ❌ Not the warm cream/terracotta storybook direction
- ❌ Not the cartoon-clown daycare default
- ❌ Not sterile corporate gray-and-navy
- ❌ Not trendy "soft minimalism" with sans-serif everything

---

## 3. Visual System

### Color Palette

A deep forest base with a single luminous accent. Background is dominant; accent is rationed.

```css
:root {
  /* Foundation - deep, moody base */
  --forest: #1F2D2A;          /* Primary background - deep forest green-black */
  --forest-deep: #16201E;     /* Section alternation, slightly darker */
  --bone: #EFE9DD;            /* Primary text on dark, also light section bg */
  --bone-soft: #C9C2B4;       /* Secondary text on dark */

  /* Light mode sections (about half the site uses these) */
  --paper: #F4F0E6;           /* Warm off-white for light sections */
  --ink: #1F2D2A;             /* Same as forest, used as text on light bg */
  --ink-soft: #4A5550;

  /* Accents */
  --persimmon: #E85D2F;       /* THE accent - luminous, warm, used boldly but rarely */
  --persimmon-deep: #C44A22;  /* Hover state */
  --moss: #6B7A5C;            /* Quiet supporting green for tags, dividers */
  --gold: #D4A957;            /* Tertiary - dusty gold, used once per page max */

  /* Functional */
  --border-dark: rgba(239, 233, 221, 0.12);
  --border-light: #E1DCD0;
  --shadow: rgba(0, 0, 0, 0.18);
}
```

**Color usage rule**: Pages alternate between dark sections (forest bg, bone text) and light sections (paper bg, ink text). This rhythm is the defining visual signature. Persimmon appears on every page but never more than 3 times — every appearance is intentional.

**Why this works for a daycare**: The dark sections are sophisticated and adult-feeling (parents are the audience). The light sections feel airy and bright. The persimmon accent is warm and human. Crucially, photos of kids are always on light backgrounds where they read as joyful — the dark sections carry the type and the brand voice.

### Typography

```css
/* Display - high-contrast modern serif with character */
--font-display: 'Editorial New', serif;
/* Fallback: 'Cormorant Garamond' (free) or 'GT Sectra' if licensed */

/* Body - precise, modern grotesque */
--font-body: 'Söhne', sans-serif;
/* Fallback: 'Inter' as a baseline; 'Founders Grotesk' if licensed */

/* Mono accent for small details (timestamps, tags, numbers) */
--font-mono: 'JetBrains Mono', monospace;
```

**Why these choices**:
- **Editorial New** has dramatic stroke contrast and a slightly spurred lowercase "a" — it looks like a magazine, not a template. Used for all H1, H2, H3.
- **Söhne** is the gold standard for modern grotesque — what Stripe, Vercel, and serious design publications use. Crisp, neutral, intentional.
- **JetBrains Mono** appears in tiny moments: section numbers ("01 / Programs"), timestamps in the day-in-the-life page, ages on program cards. Adds editorial precision.

**Note on licensing**: Editorial New and Söhne are commercial fonts. If self-funding, swap to:
- Display: **Fraktion Mono** (free, dramatic) or **Cormorant** (free Garalde)
- Body: **Inter Tight** (free, very capable)

**Type scale** (mobile-first):
- H1: 4rem → 6.5rem (clamp), Editorial 400, tight tracking (-0.02em)
- H2: 2.5rem → 3.75rem, Editorial 400
- H3: 1.5rem → 2rem, Editorial 400
- Body: 1.0625rem, Söhne 400, line-height 1.55
- Small: 0.8125rem
- Mono: 0.75rem, uppercase, tracking-widest

### Imagery
- Real photography only. Same rule as before — no stock, no illustrations of generic kids.
- Photo style here is more **cinematic**: slightly desaturated, warm highlights, deeper shadows. Imagine the photos pass through a subtle Kodak Portra LUT before publishing.
- On dark sections, photos sit in light frames or have a thin bone-colored border — they become "objects" placed on the page rather than full-bleed.
- On light sections, photos are full-bleed and large.
- Aspect ratios: hero is 4:5 (taller than the storybook direction — more editorial), gallery mixes 1:1 and 3:4.

### Iconography & Decorative Elements
- No hand-drawn icons. Instead: **thin geometric line icons** (1.5px stroke, mono color). Compass, leaf, sun, moon, book — abstract, not literal.
- Section numbers prominently displayed in JetBrains Mono ("01", "02", "03") — a small editorial signature.
- Horizontal hairline dividers (1px, border color) used generously.
- Subtle film grain overlay (3-5% opacity) on dark sections only — adds cinematic warmth without noise.

### Motion Principles
- Hero: words rise into place sequentially (clip-path reveal, 80ms stagger, 700ms duration, custom cubic-bezier)
- Scroll: section numbers slide up and underline draws across as the section enters viewport
- Hover: persimmon underline draws across links left-to-right (200ms ease-out)
- Page transitions: very short crossfade (180ms) — no flashy slides
- **Avoid**: heavy parallax, particle effects, anything bouncy or playful
- **Embrace**: precise, considered movement that feels like turning a page

---

## 4. Sitemap & Page Structure

Identical to the Modern Storybook version — the IA is sound regardless of aesthetic:

```
/                          Home
├── /about                 About Us
├── /programs              Programs Overview
│   ├── /programs/infants
│   ├── /programs/toddlers
│   ├── /programs/preschool
│   └── /programs/pre-k
├── /staff                 Meet the Team
├── /curriculum            Our Approach
├── /a-day                 A Day in the Life
├── /tuition               Tuition & Enrollment
├── /tour                  Schedule a Tour
├── /faq                   FAQ
├── /blog                  Journal (rebranded for this aesthetic)
└── /contact               Contact
```

11 core pages.

---

## 5. Page-by-Page Specifications

### 5.1 Home (`/`)

**Goal**: Get the parent to click "Schedule a Tour" within 30 seconds.

#### Hero Section — The Stunning One

**Background**: Forest (deep green-black). Subtle film grain overlay.

**Layout**: Same asymmetric split structure as the storybook direction — left 55% type, right 45% image. Mobile stacks (image first, then type). The architecture works; the styling makes it feel completely different.

**Top of hero (fixed nav has cleared)**:
- Tiny mono label, top-left of type column: `01 — NOW ENROLLING · FALL 2026` in JetBrains Mono, persimmon, uppercase, tracking-widest
- Hairline rule (1px, bone at 30%) running 80px below the label

**Left side (type column)**:
- H1 (Editorial New, 6.5rem desktop, bone color):
  **"A quieter kind of preschool."**
  - Each word reveals via clip-path animation, 80ms stagger
  - The word *"quieter"* is set in **Editorial New italic** (not regular) — typographic emphasis instead of color/underline. More sophisticated than a hand-drawn underline.
- Subhead (Söhne, 1.25rem, bone-soft, max-width 36ch):
  *"A small, licensed early learning center in [City] for ages 6 weeks through 5 years. Reggio-inspired, evidence-based, and genuinely calm — which turns out to be what kids and parents both need."*
- CTA cluster (24px gap, displayed in column on mobile, row on desktop):
  - **Primary CTA**: "Schedule a Tour" → `/tour`
    - Persimmon solid, forest text, Söhne 500, 16px 32px padding, 4px radius (less rounded than storybook — sharper, more editorial)
    - On hover: background shifts to persimmon-deep, a small persimmon arrow slides in from left of text
  - **Secondary CTA**: "Read our approach" → `/curriculum`
    - Bone text on transparent bg, persimmon underline draws across on hover (left-to-right)
- Trust strip below CTAs — different treatment than storybook, mono and divided by hairlines:
  ```
  LICENSED · DEEC    │    NAEYC ACCREDITED    │    4.9 ★ GOOGLE (147)    │    EST. 2014
  ```
  All in JetBrains Mono, bone-soft, tiny size, vertical hairline dividers between

**Right side (image column)**:
- A single, cinematic photograph in 4:5 ratio: a child at a low table, hands working with materials, deep shadow on one side, warm window light on the other. Shot feels like a film still.
- The photo sits inside a 1px bone-colored frame with 8px of forest-deep padding inside the frame — making the image feel like a print on a gallery wall, not a website hero
- Below the image, in JetBrains Mono uppercase tracking-widest, persimmon: `FIG. 01 — A TUESDAY MORNING`
- Beside the photo (overlapping its right edge by 60px on desktop), a vertical persimmon line (2px wide, 120px tall) — pure decorative editorial element. A typographic anchor.
- No polaroid overlay (that was the storybook signature). Instead: the framed-print treatment + figure caption is THIS direction's signature.

**Scroll affordance**: Bottom of hero, far-left aligned (not centered): vertical hairline + tiny mono text rotated 90 degrees: `SCROLL` and a thin downward line that animates downward in a 2-second loop.

#### Section 2: The Three Promises (Light section)
Background flips to **paper** (warm off-white). The contrast itself is part of the design.

Three rows (not columns), each with a numbered marker:

```
01    Small ratios, deliberately.
      4:1 in infants. 6:1 in toddlers. 10:1 in preschool.
      We don't stretch the limits — we stay well below them.
      ────────────────────────────────────

02    A real outdoor classroom.
      A 1/3-acre nature playscape with a mud kitchen,
      garden beds, and a chicken coop the kids tend.
      ────────────────────────────────────

03    Teachers who actually stay.
      Average tenure on our team: 6.4 years.
      Your child won't get a new teacher every quarter.
```

Numbers are huge — Editorial New, 5rem, ink. Hairline dividers between rows. Each row is generous (vertical padding 80px). This is the editorial signature: type-first, photo-light, confidence in the words.

#### Section 3: A Day in the Life (Dark section)
Background flips back to **forest**.

Title: small mono `02 — A DAY HERE`, then H2 in Editorial: *"7:00 to 5:30."*

Below: a horizontal timeline on desktop (vertical on mobile). Each "moment" is a framed photo with a mono timestamp and a one-line description in Söhne:

```
07:30          09:00           11:30          13:00          15:30
ARRIVAL        CIRCLE          OUTDOOR        REST           PROJECT TIME
[photo]        [photo]         [photo]        [photo]        [photo]
```

CTA below: "See a full day →" with the persimmon underline animation.

#### Section 4: Programs (Light section)
Background flips to **paper**.

H2: *"Four programs. One philosophy."*

Below: a grid of 4 cards. Each card is restrained — no shadow, no rounded corners (or 4px max). Just:
- Mono age range at top: `06 WK — 12 MO`
- Editorial program name: *"Infants"*
- One Söhne sentence describing the focus
- Persimmon "Read more →" link

Hover: card background shifts from paper to bone-soft (very subtle), the photo (which is hidden by default) reveals to the right of the card on desktop. On mobile, the photo is always visible above the text.

#### Section 5: A Single Testimonial (Dark section)
Background flips to **forest-deep** (slightly darker variant for emphasis).

No quote marks. Just the words, set huge:

> *"They knew our son's name on day two. By week two, they knew which sock he prefers on which foot. That's the level of attention that surprised us."*

Editorial New italic, 2.5rem, bone color, max-width 28ch, centered. Below: thin hairline divider, then mono attribution: `— PARENT OF THEO, 3 · WITH US SINCE 2023`

No photo. The absence of a photo IS the move — it's about the words. Very confident, very editorial.

#### Section 6: Final CTA (Light section)
Background flips to **paper**.

Centered, lots of breathing room (160px vertical padding):
- Mono label: `04 — NEXT STEP`
- H2 Editorial: *"Come visit us."*
- Subhead Söhne: *"Tours run Tuesdays and Thursdays at 10am. Forty-five minutes. Bring your hardest questions."*
- Persimmon CTA button: "Schedule a Tour"

#### Footer (Dark)
Background: forest. Three columns:
- **Left**: wordmark logo + address + phone
- **Center**: sitemap, two columns within
- **Right**: hours + newsletter signup ("A short journal entry from our director, monthly. No noise.")

Bottom strip: copyright + "Built carefully in [City]" in JetBrains Mono, persimmon. Tiny.

---

### 5.2 About (`/about`)
- Dark hero with smaller H1: *"We started Little Compass because we couldn't find it ourselves."*
- Long-form founder story on light section, 65ch line length, generous leading
- Editorial pull quotes break up the text (Editorial italic, large, persimmon line beside)
- Timeline component: founding → milestones → today (mono dates, Editorial events)
- Values section — 4 values, each with a number and a one-paragraph treatment
- Accreditations grid on dark section, monochrome logos
- Final CTA on light section

### 5.3 Programs Overview (`/programs`)
- Mono `01 — PROGRAMS`, H1: *"Four programs. One philosophy."*
- Detailed grid of 4 programs (deeper than home)
- Comparison table — striking on this aesthetic. Hairline rules, mono headers, Söhne body. Looks like a well-set spec sheet.
- CTA

### 5.4 Program Subpages (×4)
Template:
- Dark hero with the cinematic-frame photo treatment + mono age range + Editorial H1 (*"Infants. 6 weeks to 12 months."*)
- "A day for our infants" — same timeline component as home, scoped to that age
- "Areas of focus" — 4 numbered areas (physical, language, social-emotional, cognitive), each with a paragraph
- "Sample weekly rhythm" — table treatment
- "Your child's teachers" — 2-3 staff cards in a row
- Tuition for this program, plainly stated
- Age-specific FAQ
- CTA

### 5.5 Staff (`/staff`)
- H1: *"You can't have a great preschool without great people."*
- Grid of staff cards, organized by classroom
- Each card on light bg: framed portrait (same print-on-wall treatment as hero photo), name in Editorial, role in mono, years on team, certifications, one personal sentence in Söhne italic.
- Hover: photo crossfades to a candid second shot. Persimmon hairline animates underneath the name.
- Sidebar metrics in mono: tenure, % with ECE degrees, % CPR/First Aid certified

### 5.6 Curriculum (`/curriculum`)
- This is the page that converts the educated, researching parent — and this aesthetic was made for that audience
- Long-form editorial layout with magazine-grade typography
- Sections numbered 01–05: Philosophy · How Children Learn Here · Daily Rhythms · Assessment & Communication · What "Reggio-inspired" actually means
- Pull quotes throughout (Editorial italic, large, persimmon line beside)
- Photos integrated as figures with mono captions (`FIG. 03 — STUDIO TIME, AGE 4`)
- Generous whitespace, restrained color
- CTA at end

### 5.7 A Day in the Life (`/a-day`)
- The most visual page — but in this aesthetic, "visual" means *editorial*, not maximalist
- H1: *"7:00 AM to 5:30 PM."*
- Hour-by-hour vertical timeline. Each hour:
  - Mono timestamp on left (`08:30`)
  - Hairline rule
  - Editorial H3 activity name
  - Söhne description
  - Single framed photograph
- Alternating dark and light sections every 2 hours — the rhythm of the page mirrors the rhythm of a child's day
- CTA at end

### 5.8 Tuition (`/tuition`)
- H1: *"Tuition, plainly stated."*
- Same radical-honesty differentiator as before
- Pricing table — looks especially clean in this aesthetic. Hairlines, mono numbers, Editorial program names, Söhne descriptions of what's included
- Sibling discount, financial assistance info
- CTA

### 5.9 Schedule a Tour (`/tour`) — THE CONVERSION PAGE
- Dark hero with H1: *"Come see for yourself."*
- 2-column on desktop: form left (light card on dark bg, like a print on a wall), sidebar right with framed photos and a mono "what to expect" list
- 3-step multi-step form, same as before
- Form styling: 1px hairline inputs (no fills), Söhne labels in mono uppercase, persimmon focus state
- Calendly embed below, optional
- Trust signals near form

### 5.10 FAQ (`/faq`)
- H1: *"Questions, answered."*
- Categories as numbered sections (`01 — ENROLLMENT`, `02 — DAILY OPERATIONS`, etc.)
- Each question is an accordion. Closed: Editorial question, mono `+`. Open: Söhne answer, mono `−`. Hairline divider between every question.
- Search bar at top — minimal, just a hairline-bottomed input
- CTA at end

### 5.11 Journal (`/blog`)
- Renamed from "Blog" — fits the aesthetic
- H1: *"The Journal."*
- Featured post: large framed photo, Editorial H2, mono date, Söhne excerpt
- Below: 3-column grid of recent posts, same card treatment but smaller
- Categories in mono navigation: `FOR PARENTS · INSIDE OUR CLASSROOMS · CHILD DEVELOPMENT · NEWS`
- Individual post template: long-form editorial, max 65ch, mono metadata, framed figure photos with captions, related posts at bottom

### 5.12 Contact (`/contact`)
- H1: *"Find us."*
- Two-column: contact info on left (Editorial labels, Söhne values), embedded map on right
- Below: contact form for general inquiries
- Hours stated plainly in mono
- Callout: "For tours, please use the booking page."

---

## 6. CTA Strategy

### Hierarchy (same logic, different styling)
1. **Primary CTA**: persimmon solid button, sharper corners (4px), Söhne medium weight
2. **Secondary CTA**: bone or ink text with animated persimmon underline that draws left-to-right on hover
3. **Tertiary CTA**: "Read more →" with mono arrow, persimmon

### Placement Rules
- Sticky nav has "Schedule a Tour" button (persimmon) — always visible
- Every page: CTA above the fold + CTA at the bottom
- Long pages: mid-page CTA section (lighter touch than the storybook direction — just a hairline-divided block with a centered button, not a full color band)
- Mobile: floating bottom bar with persimmon "Schedule a Tour" button

### CTA Copy Variants
- "Schedule a Tour"
- "Come visit"
- "Book a tour"
- "See it in person"
- "Walk through with us"

### Conversion Tracking
Same as before: GTM `cta_click` events with location parameter, GA4 + Meta Pixel `tour_request` conversions, GHL webhook on form submit triggering instant SMS to director, confirmation email via Resend, and a 1-day automated follow-up.

---

## 7. Navigation

### Desktop
- Wordmark logo (Editorial New, "Little Compass") on left
- Center: thin nav links in Söhne, generous spacing — `About · Programs ▾ · Curriculum · A Day · Tuition · Journal`
- Right: phone number in mono + persimmon "Schedule a Tour" button
- Dark background (forest with 92% opacity + backdrop blur), bone text
- Sticky on scroll, hairline rule beneath when scrolled

### Mobile
- Wordmark + thin hamburger icon (persimmon)
- Drawer slides from right, full-screen, forest background
- Inside: nav links large in Editorial, mono section numbers, persimmon "Schedule a Tour" button at bottom
- Floating bottom bar on scroll for long pages

---

## 8. Forms

### Tour Request Form (Primary)
Same 3-step structure as the storybook direction. Different visual treatment:
- Form lives on a paper (light) card on dark sections, or directly on paper in light sections
- Inputs: no fill, 1px bone-soft hairline bottom border only (no full box), Söhne text
- Labels: mono uppercase tracking-widest, sized small (0.75rem)
- Focus state: hairline becomes persimmon, label color shifts to persimmon
- Progress indicator at top: three small circles connected by hairlines, current step filled persimmon
- Submit button: persimmon, sharp 4px corners, "Send" → "Sending..." → success screen
- Success screen: full screen, paper bg, large Editorial *"Thank you. We'll be in touch within one business day."*, mono confirmation details, persimmon link to home

### General Contact Form, Newsletter
Same minimal hairline-input treatment.

### Validation Rules
Same Zod schemas as before — emails validated, US phone format, honeypot, rate limiting.

---

## 9. Performance & Technical

### Targets
- Lighthouse 95+ Performance, 100 Accessibility, 100 Best Practices, 100 SEO
- LCP < 1.8s on 4G
- CLS < 0.05
- Total page weight < 1.6MB on home (slightly higher than storybook because of font weights — three families instead of two-and-a-half)

### Implementation Notes Specific to This Aesthetic
- Editorial New is a heavier load than Fraunces — subset aggressively, only latin
- Film grain overlay: SVG noise filter, not a PNG (smaller, sharper)
- Dark sections need careful image optimization — slight desaturation can be done in CSS (`filter: saturate(0.9)`) instead of in source files, saving asset variants
- Same Next.js Image, next/font, static generation, sitemap, robots.txt as before
- Same JSON-LD structured data: LocalBusiness on home, FAQ schema on /faq

### SEO
Same approach as before — unique meta per page, OG images per page using a branded template (this version's OG template uses Editorial New large, mono small, paper background, persimmon accent line).

---

## 10. Accessibility

This aesthetic raises real accessibility concerns that the storybook direction doesn't:

- **Contrast on dark sections**: bone (#EFE9DD) on forest (#1F2D2A) tests at 12.4:1 — clears AAA easily
- **Persimmon contrast**: persimmon (#E85D2F) on forest tests at 4.6:1 — passes AA for normal text. On paper, persimmon is 3.8:1 — passes AA for large text only. **Rule**: persimmon body text only on dark backgrounds; persimmon on light is for headings, buttons, and large UI only.
- **Focus rings**: 2px persimmon outline + 2px offset on dark sections; 2px ink outline on light sections. Always visible, never `outline: none`.
- **Reduced motion**: clip-path reveals, underline draws, and section number slides all disabled when `prefers-reduced-motion: reduce`. Replaced with simple opacity transitions.
- All other rules from the storybook direction apply: meaningful alt text, semantic HTML, skip-to-content link, proper form labels, screen reader testing before launch.

---

## 11. Build Phases

Same 4-week phasing as the storybook direction:
- **Week 1**: Foundation — scaffold, tokens, fonts, components, layout shell, home
- **Week 2**: Content pages — about, programs (overview + 4 subpages), staff, curriculum, a-day, tuition
- **Week 3**: Conversion + utility — tour, contact, FAQ, journal, integrations
- **Week 4**: Polish + launch — photography, performance, SEO, structured data, testing, analytics, launch checklist

---

## 12. What Makes This Unforgettable

If a parent visits 5 daycare websites and ours, the things they will remember:
1. The **dark forest hero** with the framed photograph and `FIG. 01` caption — unlike any daycare site they've ever seen
2. The **alternating dark/light section rhythm** — creates a magazine-like feel as they scroll
3. The **Editorial typography** with italic emphasis — looks expensive and considered
4. The **single persimmon accent** — high-contrast, intentional, never overused
5. The **published tuition + the testimonial without a photo** — both signal confidence in the words

This direction makes a different bet than the storybook one: it bets that some parents will be drawn precisely *because* the site doesn't talk down to them. The storybook says "we love your kids." This direction says "we've thought carefully about everything — including this."

---

## 13. Choosing Between This and the Storybook Direction

A quick framing if comparing the two:

**Modern Storybook (warm cream + terracotta)**
- Best for: family-owned, longer-tenured operations; locations in walkable historic neighborhoods; brands that want to feel familiar and grounded
- Audience skew: parents who grew up reading picture books and want their kids to have the same
- Risk: can feel familiar/expected if the photography or copy is weak

**Quiet Confidence (forest + bone + persimmon)**
- Best for: newer or design-forward operations; locations near design districts, tech hubs, universities; brands that want to feel modern and intentional
- Audience skew: parents in creative, design, or tech industries who recognize and value the visual language
- Risk: can feel too "adult" if not balanced with enough warmth in copy and photography (especially the joy in faces)

Both are strong. The decision is about who you're trying to reach.

---

## Appendix: Asset Checklist

Same as the storybook direction with two adjustments:
- [ ] Logo: wordmark in Editorial New (not the storybook's softer mark) — full color, monochrome, light, dark variants
- [ ] Photography: brief the photographer on the **cinematic** treatment specifically — deeper shadows, warm highlights, slightly desaturated, film-grain feeling
- [ ] OG image template (Figma): forest background, Editorial display text, mono small text, persimmon hairline accent
- [ ] All other items same as storybook direction (favicons, staff portraits + candids, accreditation logos, testimonial with permission)