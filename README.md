# YogaWellness

*Breathe. Move. Belong.* This is the frontend for YogaWellness, built with Next.js (App Router), TypeScript, Tailwind CSS v4 and Motion.

Content lives in typed files in `src/data/`. Blog posts and testimonials can also be managed from a
Supabase-backed admin area at `/admin`; see [ADMIN.md](ADMIN.md). The site works without it.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run format     # Prettier
```

Requires Node 20.9 or newer.

## Folder structure

```
public/            favicon, images/ (logo, og-image), videos/ (hero video goes here)
src/app/           routes (one folder per page), layout, template (page transition), sitemap, robots
src/components/
  layout/          Header, MobileMenu, Footer, WhatsAppFloat, SkipLink, Logo
  ui/              Button, Container, Section, SectionHeading, Badge, Card, Input, Select, Accordion, Tabs, Divider
  motion/          Reveal, Stagger, Parallax, ProcessSteps, MountainLayers, MagneticButton, Marquee, Counter, PageTransition, BreathingCircle
  home/            the home page sections
  classes/ retreats/ pricing/ journal/ teachers/ wellness/ workshops/ testimonials/ faq/   page-specific pieces
  shared/          TeacherCard, TestimonialCard, HealthNote, NewsletterForm, ContactForm, FAQList, CTABand, PageHero, JsonLd…
src/data/          ALL copy and content (edit these); journal post bodies are in src/data/journal/
src/lib/           cn(), SEO metadata helper, JSON-LD builders, WhatsApp link, date and price formatting
src/hooks/         useScrollDirection, useMediaQuery
src/types/         shared TypeScript types
```

## Editing content

You don't need to touch any layout code to change content:

| What | File |
| --- | --- |
| Brand, contact details, currency, time zone, home page copy | `src/data/site.ts` |
| Stats band (sample figures) | `src/data/stats.ts` |
| "Why people practise with us" | `src/data/benefits.ts` |
| Navigation, Classes dropdown, About links, footer | `src/data/navigation.ts` |
| Class styles, class flow steps and "what to expect" | `src/data/classes.ts` |
| Weekly timetable (India time) | `src/data/schedule.ts` |
| Focus areas (filter chips and Home grid) | `src/data/focusAreas.ts` |
| Teachers | `src/data/teachers.ts` |
| Retreats (dates, prices, highlights, itinerary, rooms, FAQ) | `src/data/retreats.ts` |
| Workshops | `src/data/workshops.ts` |
| Wellness services | `src/data/wellness.ts` |
| Private sessions, how it works, who it suits | `src/data/privateSessions.ts` |
| Prices and pricing FAQ | `src/data/pricing.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Journal topic hubs and helpers | `src/data/posts.ts` |
| Journal post bodies (by hub) | `src/data/journal/*.ts` |
| Yoga glossary | `src/data/glossary.ts` |
| FAQ groups | `src/data/faqs.ts` |
| Inner page copy, legal pages, 404 | `src/data/pages.ts` |

New class styles, teachers, wellness services, retreats and posts get their own pages and sitemap entries automatically.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home |
| `/classes` | Weekly schedule with focus chips and filters, local-time display, class style grid |
| `/classes/[slug]` | One page per class style (10) |
| `/private-sessions` | 1:1, couples and corporate sessions |
| `/workshops` | Upcoming workshops with an online / in-person filter |
| `/online-studio` | Online membership |
| `/retreats`, `/retreats/[slug]` | Retreats in India |
| `/wellness`, `/wellness/[slug]` | Wellness services (6) |
| `/nutrition` | Diet & Nutrition: 7 programs, plan finder, daily guide, nutrients, recipes |
| `/nutrition/recipes/[slug]` | Recipe pages (12) with ingredients, method and nutrition |
| `/wellness-plans` | Combined Yoga + Nutrition plans (5) |
| `/teachers`, `/teachers/[slug]` | Teachers list with filters and helper; full profiles (8) |
| `/journal`, `/journal/[slug]` | 12 posts, topic hubs, glossary, reading progress and live table of contents |
| `/about`, `/testimonials`, `/faq`, `/pricing`, `/contact`, `/free-7-day-plan` | Supporting pages |

## Jayanti platform (home page, services, assessments)

| Route | What it is |
| --- | --- |
| `/` | Eight-section home: hero, Meet Jayanti, services, healthy ageing, client stories, programs, consultation, resources |
| `/services` | Four service categories and every individual program |
| `/health-programs/[slug]` | 10 program pages, each with its own assessment form |
| `/consultation` | Free consultation booking (sent through WhatsApp) |
| `/resources` | Educational topics |
| `/api/assessment` | Receives assessments and checks them again on the server |

Content files:
- `src/data/jayanti.ts`: profile and home copy. Items with `placeholder: true` show as "To be updated" until replaced. Never add credentials Jayanti does not hold.
- `src/data/services.ts`, `src/data/healthPrograms.ts` (programs and assessment questions), `src/data/structuredPrograms.ts` (1/2/4/6-month programs; add `price` only when confirmed; check the session counts), `src/data/resources.ts`.
- `src/data/reels.ts`: the home page "Watch" clips (files in `public/videos/`, see its README). Silent on purpose; use only footage of people who agreed to appear.
- `src/data/clientStories.ts`: empty on purpose. Add real stories only, with written consent on file.

### Assessment storage (required before assessments go live)

Nothing is stored yet. `/api/assessment` validates every submission (allowed fields only, number ranges, PDF/JPG/PNG checked by file contents, up to 3 files and 4 MB in total), then calls `storeAssessment()` in `src/lib/assessmentStorage.ts`. Until `ASSESSMENT_WEBHOOK_URL` (https) and `ASSESSMENT_WEBHOOK_SECRET` are set in Vercel, it refuses submissions and the form points visitors to a consultation or WhatsApp instead.

Connect it only to a private, access-controlled service that encrypts data at rest and limits access to authorised staff. Never use a public bucket, a shared spreadsheet or an ordinary inbox. Check your local health-data rules too.

### Forms that do not send yet

The general contact form at `/contact` (and the nutrition plan finder's "send my answers") only shows a thank-you message; it is not connected to email or storage. The consultation form works today because it hands off to WhatsApp.

## Diet & Nutrition content

- Programs, daily guide, nutrients and plan-finder options: `src/data/nutrition.ts`
- Recipes: `src/data/recipes.ts` (nutrition values are approximate, per serving)
- Combined plans: `src/data/wellnessPlans.ts` (SAMPLE prices)
- The plan finder runs in the browser only. It suggests an existing program and never shows calorie targets or medical advice. Visitors can send their answers to the team through the contact form.
- Have a registered dietitian or qualified nutritionist review this content before launch.

## Before launch: replace the sample content

Everything marked SAMPLE is placeholder content for layout only.

- **Teachers** (`src/data/teachers.ts`): replace names, bios, credentials (all marked "sample"), photos and Instagram links with real, verified details. Keep each `slug` stable if pages are already shared, or update every reference to it: `schedule.ts`, `retreats.ts` (`teacherSlugs`), `workshops.ts`, `wellness.ts` (`practitionerSlug`), journal `authorSlug` and `about.founder.teacherSlug` in `pages.ts`. `filterStyles` drives the filter chips, `helperTags` drives "Find the right teacher" and `offersPrivate` controls who appears on Private sessions.
- **Testimonials** (`src/data/testimonials.ts`): replace with real reviews, used with permission. Avoid health outcome claims.
- **Stats** (`src/data/stats.ts`): replace with real figures.
- **Prices** (`pricing.ts`, `privateSessions.ts`, `wellness.ts`, `workshops.ts`, `retreats.ts`): all are sample prices in Indian rupees (INR). Replace them with your real prices.
- **Dates**: workshop and retreat dates, and the weekly schedule.
- **Contact**: the WhatsApp number in `site.ts` comes from Jayanti's flyer (confirm it), and the social links are placeholders. The studio street address and postcode are left empty until confirmed.
- **Images**: Unsplash photos chosen for layout. Check that each image and its `alt` text fits before launch, especially the teacher portraits, which are stock photos and not the real teachers.

### Content rules
No medical claims: write "may help you feel" and "supports relaxation", never "cures", "treats", "heals", "detoxifies" or "guaranteed". Pages for prenatal, back care, breathwork, Ayurveda, nutrition, wellness and retreats show the standard `HealthNote`.

### WhatsApp number
In `src/data/site.ts`, set `whatsappNumber` to your number in international format, digits only (India is `91`, so `919876543210`). It is currently the number from Jayanti's flyer. The prefilled message is `whatsappMessage`.

### Site URL
Set `siteUrl` in `src/data/site.ts` to your real domain. Canonical URLs, the sitemap and JSON-LD all use it.

### Currency
Change `currency` in `src/data/site.ts` (for example `{ code: "EUR", locale: "de-DE" }`). All prices use `formatPrice()` in `src/lib/format.ts`.

### Hero video
Put an MP4 file at `public/videos/hero-mountains.mp4` (see `public/videos/README.md`). Until that file exists, and for visitors who prefer reduced motion, the poster image (`heroPoster` in `site.ts`) is shown instead. The Online Studio sample class video goes at `public/videos/sample-class.mp4`.

### Images
Images are Unsplash URLs kept in the data files. To swap one, change its photo id in the `unsplash("…")` call, or use any full `https://images.unsplash.com/...` URL. To use other hosts, add them to `images.remotePatterns` in `next.config.ts`. You can also put local files in `public/images/` and use paths like `/images/my-photo.jpg`. Always update the `alt` text.

Replace `public/images/og-image.svg` with a 1200×630 PNG or JPG for the best social previews, then update `ogImage` in `site.ts`.

## Forms
The newsletter, free-plan and contact forms validate in the browser and show a success message, but they don't send data anywhere yet. To connect your email or CRM tool, update the `onSubmit` handlers in `src/components/shared/NewsletterForm.tsx` and `ContactForm.tsx`.

## Motion and accessibility
- All animation respects `prefers-reduced-motion`. When it's on, the video, parallax, marquee, magnetic buttons and reveals are switched off.
- Content is visible without JavaScript. Hidden animation states are overridden in a `<noscript>` style, and the hero headline animates with CSS only.
- Only `transform`, `opacity` and `filter` are animated.
- Filter grids (teachers, workshops, testimonials, schedule) use Motion layout animations, and process steps draw a line as you scroll. Both are switched off with reduced motion, via `MotionConfig reducedMotion="user"`.
- Online class times are stored in India time (UTC+5:30). The visitor's own time is worked out in the browser (`LocalTime`, `toLocalSlot()` in `src/lib/format.ts`).

## Deploy to Vercel
1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. At [vercel.com/new](https://vercel.com/new), import the repository. The framework is detected as Next.js, so no settings are needed.
3. Click **Deploy**, then add your domain under Project → Settings → Domains and update `siteUrl`.
