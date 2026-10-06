/**
 * Global brand, contact and navigation content.
 * Everything marked REPLACE should be swapped for your real details before launch.
 */

export const site = {
  name: "Yoga & Wellness",
  shortName: "Y&W",
  tagline: "Yoga, nourishment and quiet minds — for every stage of life.",
  description:
    "A boutique yoga and wellness studio offering yoga classes, personalized nutrition plans, meditation and specialist senior wellness — online and in person.",
  url: "https://www.yogaandwellness.example", // REPLACE with your production domain
  locale: "en_US",
  ogImage: "/images/og.jpg",
  primaryCta: { label: "Get Your Personalized Wellness Plan", href: "/nutrition#get-your-plan" },
  contact: {
    email: "hello@yogaandwellness.example", // REPLACE
    phone: "+1 (555) 014-2290", // REPLACE
    phoneHref: "tel:+15550142290", // REPLACE
    whatsapp: "https://wa.me/15550142290", // REPLACE
    address: {
      street: "12 Garden Lane", // REPLACE
      city: "Your City", // REPLACE
      region: "State", // REPLACE
      postalCode: "00000", // REPLACE
      country: "Country", // REPLACE
    },
    hours: [
      { days: "Mon – Fri", time: "6:30 am – 8:30 pm" },
      { days: "Saturday", time: "7:30 am – 1:00 pm" },
      { days: "Sunday", time: "Online classes only" },
    ],
    geo: { lat: 0, lng: 0 }, // REPLACE for structured data
  },
  social: [
    { label: "Instagram", href: "https://instagram.com/", icon: "instagram" }, // REPLACE
    { label: "Facebook", href: "https://facebook.com/", icon: "facebook" }, // REPLACE
    { label: "YouTube", href: "https://youtube.com/", icon: "youtube" }, // REPLACE
  ] as const,
};

export type MegaItem = { label: string; href: string; description: string };
export type NavItem = {
  label: string;
  href: string;
  mega?: { intro: { title: string; text: string; cta: { label: string; href: string } }; groups: { title: string; items: MegaItem[] }[] };
};

export const navigation: NavItem[] = [
  {
    label: "Yoga",
    href: "/yoga",
    mega: {
      intro: {
        title: "Move with intention",
        text: "Small, unhurried classes for every body — online or one-to-one.",
        cta: { label: "Explore all classes", href: "/yoga#classes" },
      },
      groups: [
        {
          title: "Styles",
          items: [
            { label: "Hatha Yoga", href: "/yoga#classes", description: "Slow, grounding foundations" },
            { label: "Vinyasa Flow", href: "/yoga#classes", description: "Breath-led movement" },
            { label: "Power Yoga", href: "/yoga#classes", description: "Strength with steadiness" },
            { label: "Flexibility & Mobility", href: "/yoga#classes", description: "Open up, gently" },
          ],
        },
        {
          title: "For you",
          items: [
            { label: "Beginner Yoga", href: "/yoga#classes", description: "Start here, no experience needed" },
            { label: "Yoga for Women", href: "/yoga#classes", description: "Cycle-aware practice" },
            { label: "Kids Yoga", href: "/yoga#classes", description: "Play, balance and calm" },
            { label: "Senior & Chair Yoga", href: "/seniors", description: "Supported and safe" },
          ],
        },
        {
          title: "Formats",
          items: [
            { label: "Online Group Classes", href: "/yoga#formats", description: "Live, small groups" },
            { label: "1-to-1 Yoga", href: "/yoga#formats", description: "Fully tailored sessions" },
            { label: "Find your class", href: "/yoga#class-finder", description: "Three quick questions" },
            { label: "Weekly schedule", href: "/yoga#schedule", description: "See this week's classes" },
          ],
        },
      ],
    },
  },
  {
    label: "Nutrition",
    href: "/nutrition",
    mega: {
      intro: {
        title: "Nourish, don't restrict",
        text: "Personalized plans that fit your culture, routine and goals.",
        cta: { label: "Get your plan", href: "/nutrition#get-your-plan" },
      },
      groups: [
        {
          title: "Individual plans",
          items: [
            { label: "Personalized Diet Plans", href: "/nutrition#tracks", description: "Built around you" },
            { label: "Weight Management", href: "/nutrition#tracks", description: "Steady, sustainable change" },
            { label: "Healthy Weight Gain", href: "/nutrition#tracks", description: "Build strength and energy" },
            { label: "Meal Planning", href: "/nutrition#tracks", description: "Simple weekly structure" },
          ],
        },
        {
          title: "Women's wellness",
          items: [
            { label: "PCOS & PCOD Wellness", href: "/nutrition#tracks", description: "Supportive daily habits" },
            { label: "Thyroid-supportive Nutrition", href: "/nutrition#tracks", description: "Steady energy" },
            { label: "Hormonal & Menstrual Wellness", href: "/nutrition#tracks", description: "Eat with your cycle" },
            { label: "How it works", href: "/nutrition#how-it-works", description: "Four simple steps" },
          ],
        },
      ],
    },
  },
  { label: "Mind", href: "/mind" },
  { label: "Seniors", href: "/seniors" },
  { label: "Experiences", href: "/experiences" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footer = {
  blurb:
    "A boutique studio for movement, nourishment and quiet minds. Online everywhere, in person when you're near.",
  pillars: [
    { label: "Yoga & Movement", href: "/yoga" },
    { label: "Nutrition & Weight", href: "/nutrition" },
    { label: "Mind & Meditation", href: "/mind" },
    { label: "Senior Wellness", href: "/seniors" },
    { label: "Experiences", href: "/experiences" },
  ],
  quickLinks: [
    { label: "About us", href: "/about" },
    { label: "Class schedule", href: "/yoga#schedule" },
    { label: "Upcoming events", href: "/experiences#events" },
    { label: "Corporate wellness", href: "/experiences#corporate" },
    { label: "Contact", href: "/contact" },
  ],
  newsletter: {
    title: "Letters from the studio",
    text: "One slow, useful email a month — practices, recipes and new events. No noise.",
    placeholder: "Your email address",
    button: "Subscribe",
    success: "Thank you — your first letter is on its way.",
  },
  legal: "Wellness guidance, not a substitute for medical advice.",
};
