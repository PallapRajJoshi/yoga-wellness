import type { Profile } from "@/types";

/**
 * Jayanti's profile.
 *
 * IMPORTANT: Items marked `placeholder: true` are NOT real information. They show on
 * the site with a "to be updated" style until you replace the text and remove the flag.
 * Never add qualifications, certifications or experience that Jayanti does not hold.
 */
export const jayanti: Profile = {
  name: "Jayanti",
  role: "Yoga & Nutrition Wellness Guide",
  photo: {
    src: "/images/jayanti.jpg",
    alt: "Jayanti meditating cross-legged on a yoga mat beside a calm lake, eyes closed and smiling softly",
  },
  intro:
    "Namaste, I am Jayanti. I help people feel stronger, calmer and more at home in their bodies through gentle yoga, mindful breathing and simple, nourishing food.",
  story: [
    {
      text: "Add Jayanti's personal story here: how she came to yoga and nutrition, and what drew her to helping others.",
      placeholder: true,
    },
    {
      text: "Add a second paragraph about the moment or experience that shaped the way she works today.",
      placeholder: true,
    },
  ],
  qualifications: [
    { text: "Add yoga teaching qualification (name, school, year)", placeholder: true },
    {
      text: "Add nutrition or dietetics qualification (name, institution, year)",
      placeholder: true,
    },
    { text: "Add any further certifications", placeholder: true },
  ],
  experience: [
    { text: "Add years of experience teaching yoga", placeholder: true },
    { text: "Add years of experience in nutrition guidance", placeholder: true },
    { text: "Add notable roles, clinics, studios or programs", placeholder: true },
  ],
  philosophy:
    "Wellness is not a quick fix. It is built from small, kind choices repeated every day: how we move, how we breathe, what we eat and how we rest.",
  approach: [
    {
      title: "Yoga",
      text: "Gentle, steady practice adapted to your body, age and energy, from breathwork and meditation to flexibility and strength.",
    },
    {
      title: "Nutrition",
      text: "Realistic eating plans built around the food you already enjoy, your culture and your routine, never crash diets.",
    },
    {
      title: "Holistic wellness",
      text: "Sleep, stress, movement and food considered together, with care coordinated alongside your doctor where needed.",
    },
  ],
};

/** Home page copy for the eight-section layout. */
export const jayantiHome = {
  hero: {
    eyebrow: "Yoga · Nutrition · Holistic wellness",
    title: "Feel at home in your body again",
    intro:
      "Personal yoga and nutrition guidance with Jayanti, online or in person. Gentle, practical support for every age and every stage of life.",
    primary: { label: "Explore Wellness Programs", href: "/#programs" },
    secondary: { label: "Book Free Consultation", href: "/consultation" },
    badges: ["Yoga & meditation", "Diet & nutrition", "Healthy ageing"],
  },
  meet: { eyebrow: "Meet Jayanti", title: "Your guide on the mat and at the table" },
  services: {
    eyebrow: "Our wellness services",
    title: "Four ways we can support you",
    text: "Yoga and nutrition sit side by side in everything we offer, so the care you receive feels complete.",
  },
  ageing: {
    eyebrow: "Healthy ageing",
    title: "Stay active, sharp and independent for longer",
    text: "Gentle movement, brain-friendly habits and nourishing food help many people feel more confident as they grow older. Our healthy ageing support is paced for you, and families are welcome to join.",
    points: [
      {
        title: "Physical activity",
        text: "Chair yoga, balance and mobility work adapted to your comfort.",
      },
      { title: "Brain health", text: "Breathwork, meditation and simple mind-engaging routines." },
      {
        title: "Memory support",
        text: "Daily rhythms, sleep habits and social connection that support focus.",
      },
      {
        title: "Nutrition",
        text: "Easy, protein-rich and hydrating meals that suit changing appetites.",
      },
      {
        title: "Healthy lifestyle",
        text: "Small habits that make everyday life feel steadier and safer.",
      },
    ],
    cta: {
      label: "Book a healthy ageing consultation",
      href: "/consultation?service=healthy-ageing",
    },
    more: {
      label: "Healthy ageing program and assessment",
      href: "/health-programs/healthy-ageing",
    },
  },
  stories: {
    eyebrow: "Client transformations",
    title: "Real stories from real clients",
    text: "We only share stories, photos and videos with each client's written consent.",
    empty:
      "Our first client stories are being gathered with consent and will be shared here soon. Until then, we are happy to talk you through how we work in a free consultation.",
  },
  programs: {
    eyebrow: "Wellness programs",
    title: "Choose the pace that suits you",
    text: "Every program combines yoga and nutrition, and begins with a free consultation so we can shape it around you.",
    pricingNote: "Pricing is shared during your free consultation.",
  },
  consultation: {
    eyebrow: "Free wellness consultation",
    title: "Let's talk about how you would like to feel",
    text: "Book a free, no-pressure conversation with Jayanti. Share a little about your goals and we will reply on WhatsApp to arrange a time.",
  },
  resources: {
    eyebrow: "Educational resources",
    title: "Learn, cook and grow with us",
    text: "Practical, easy-to-read guides on yoga, food and everyday wellbeing.",
  },
};
