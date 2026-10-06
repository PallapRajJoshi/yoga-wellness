# Yoga & Wellness — website

A premium, highly animated yoga & wellness site built with **Next.js 16 (App Router) + TypeScript**,
Tailwind CSS, Motion, Lenis, GSAP ScrollTrigger and Lottie.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
npm run lint       # ESLint (flat config)
npm run typecheck  # tsc --noEmit
```

Requires Node 20.9+.

## Pages

| Route | What's there |
|---|---|
| `/` | Hero (word reveal, parallax, breathing circle, floating botanicals, Lottie lotus), benefits marquee, five-pillar bento grid, count-up stats, about preview, pinned horizontal testimonials, final CTA |
| `/yoga` | Parallax hero, 8-class grid, Online Group / 1-to-1 tabs (Motion `layoutId`), 3-question class finder, weekly schedule accordion, FAQ, CTA |
| `/nutrition` | **Priority page.** Hero + CTA, animated track switcher (Individual / Women's Wellness), scroll-drawn "How it works" timeline, sample plans, 4-step "Get Your Plan" form with progress, validation and success, testimonials, FAQ, sticky mobile CTA |
| `/mind` | Slow breathing-guided hero, expandable practice cards (Motion layout), gradient ambient band, interactive 1-minute breathing exercise, cursor glow (desktop) |
| `/seniors` | Accessibility-first: larger type, high contrast, big targets, slow fades only (no word-splitting or pinned scroll). Programs, For Families, day timeline, family testimonials, free intro booking form |
| `/experiences` | Scale-in + parallax hero, categories, filterable events list (AnimatePresence reorder), masonry gallery + lightbox, corporate enquiry form, newsletter |
| `/about`, `/contact` | Studio story, values, team; contact form (pre-fills topic from `?topic=` links), hours, details |

## Where things live

- **All copy is in `/data/*.ts`** — `site.ts` (brand, contact, nav, footer), `home.ts`, `yoga.ts`, `nutrition.ts`, `mind.ts`, `seniors.ts`, `experiences.ts`, `about.ts`, `contact.ts`. Components never hardcode content. Wrap words in `*asterisks*` inside titles for italic emphasis.
- **Design tokens** — `tailwind.config.ts` (colours, type scale, shadows, keyframes) and `styles/globals.css`.
- **Animations** — every effect is a reusable component in `components/animations/` or a hook in `hooks/`.
- **Forms** — all forms post to `app/api/enquiry/route.ts` via `lib/forms.ts`. It validates and logs; connect it to your email/CRM there.

## Animation map (all 20)

| # | Effect | Implementation | Used on |
|---|---|---|---|
| 1 | Hero fade + upward reveal | `Reveal` | every hero |
| 2 | Slow parallax background | `Parallax` (GSAP ScrollTrigger scrub) | home hero, page heroes, mind ambient |
| 3 | Word-by-word reveal | `WordReveal` | all headings via `SectionHeading` |
| 4 | Image scale-in on scroll | `ScaleInImage` | about preview, experiences hero, contact |
| 5 | Soft floating elements | `FloatingElement` + CSS `float`/`floatSlow` | home hero, about, nutrition note |
| 6 | Card hover lift | `Card` (translateY(-8px) + shadow layer fade) | class, plan, pillar cards |
| 7 | Image hover zoom | `CardImage`, pillars, gallery | — |
| 8 | Smooth section reveal | `Reveal` + IntersectionObserver (`useInView`) | everywhere |
| 9 | Staggered cards | `Stagger` / `StaggerItem` | grids |
| 10 | Gentle gradient movement | `.bg-gradient-move` (transform-only drifting layer) | heroes, CTA banners |
| 11 | Breathing / pulsing circle | `BreathingCircle` (CSS keyframes) | home hero, CTAs, mind, form |
| 12 | Navbar blur + shrink | `Navbar` + `useScrollDirection` | global |
| 13 | Magnetic button | `MagneticButton` (inside `Button`) | primary CTAs |
| 14 | Testimonials horizontal reveal | `TestimonialsPinned` (GSAP pin; swipe on mobile) | home, nutrition |
| 15 | Infinite marquee | `Marquee` (CSS, pauses on hover) | home benefits |
| 16 | Count-up numbers | `CountUp` | stats band |
| 17 | Page transition fade | `PageTransition` in `app/template.tsx` | every route |
| 18 | Accordion height animation | `Accordion` | schedule, FAQs |
| 19 | Cursor-follow glow | `CursorGlow` (desktop, fine pointer) | `/mind` |
| 20 | Footer reveal | `FooterReveal` (sticky under content + rise) | global |

**Motion rules followed:** only `transform` and `opacity` are animated (the accordion's height is the one deliberate exception you asked for). Every ScrollTrigger is created inside `gsap.context`/`gsap.matchMedia` and reverted on unmount; Lenis is destroyed on unmount. With `prefers-reduced-motion: reduce`, Lenis is off, reveals show instantly, parallax / marquee / floating / cursor glow / magnetic are disabled, and CSS keyframes stop.

## Before launch — replace checklist

**Images** (`/public/images/` — every placeholder is labelled "Replace: filename"; keep the same filenames or update paths in `/data`):
- [ ] `home-hero.jpg` (wide, 1920×1200+)
- [ ] `pillar-yoga.jpg`, `pillar-nutrition.jpg` (wide), `pillar-mind.jpg`, `pillar-seniors.jpg`, `pillar-experiences.jpg`
- [ ] `about-studio.jpg`, `contact-studio.jpg`
- [ ] `yoga-hero.jpg` and `class-hatha|power|vinyasa|beginner|women|kids|chair|flexibility.jpg`
- [ ] `nutrition-hero.jpg`, `plan-balance.jpg`, `plan-women.jpg`, `plan-energy.jpg`
- [ ] `mind-hero.jpg`, `mind-ambient.jpg`
- [ ] `seniors-hero.jpg`, `seniors-families.jpg` (use real, consented photos of older adults)
- [ ] `experiences-hero.jpg`, `gallery-1` … `gallery-9.jpg`
- [ ] `og.jpg` (1200×630 social share image)
- [ ] Update every image `alt` text in `/data` to describe your real photos
- [ ] If you host images on a CDN, add it to `images.remotePatterns` in `next.config.ts`

**Lottie:**
- [ ] `/public/lottie/lotus.json` is a simple placeholder — swap for your own animation (same path, or change `home.hero.lottie`)

**Contact & brand details** (`data/site.ts`, all marked `REPLACE`):
- [ ] Production domain (`site.url`) — used for canonical URLs, sitemap, Open Graph
- [ ] Email, phone, `tel:` link, WhatsApp link
- [ ] Street address, city, region, postal code, country, opening hours, geo coordinates (structured data)
- [ ] Instagram / Facebook / YouTube URLs
- [ ] Logo — `components/ui/Logo.tsx` is an SVG lotus + wordmark; swap for your brand mark

**Copy & numbers to verify:**
- [ ] Stats on home (`2,400+ students`, `12 years`, `650+ plans`, `4.9/5`) and nutrition proof (`650+`, `92% on track`) — use only figures you can stand behind
- [ ] All testimonials (home, nutrition, seniors) — replace with real, permissioned quotes
- [ ] Prices (`From $59 / month`, `$45 / session`, `$69 / month`), class schedule and teacher names (`data/yoga.ts`)
- [ ] Team names, roles and bios (`data/about.ts`)
- [ ] Events, dates, venues and prices (`data/experiences.ts`)
- [ ] Studio founding story (`data/home.ts` → `about`)
- [ ] Have nutrition and women's-wellness copy reviewed by a qualified professional; the disclaimer "Wellness guidance, not a substitute for medical advice." appears on the nutrition page, its FAQ, its form and in the footer

**Forms:**
- [ ] Connect `app/api/enquiry/route.ts` to your email service / CRM / newsletter tool (currently logs submissions only)
- [ ] Add spam protection (e.g. Cloudflare Turnstile or hCaptcha) before going live
- [ ] Add a privacy policy page and link it from the footer and forms
