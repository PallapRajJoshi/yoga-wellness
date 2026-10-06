import type { Cta, IconName, ImageRef } from "./types";

export const about = {
  seo: {
    title: "About Our Studio & Teachers",
    description: "Meet the teachers behind Yoga & Wellness — a boutique studio built on patience, small classes and care for every stage of life.",
  },
  hero: {
    eyebrow: "About us",
    title: "Built on *patience,* shaped by *people.*",
    text: "What began as six neighbours on borrowed rugs is now a small, devoted team of teachers and coaches — still keeping classes small, still learning every student's name.",
    image: { src: "/images/about-studio.jpg", alt: "The studio's founder smiling in a sunlit practice room" } as ImageRef,
    primary: { label: "Get Your Personalized Wellness Plan", href: "/nutrition#get-your-plan" } as Cta,
    secondary: { label: "Contact the studio", href: "/contact" } as Cta,
  },
  values: {
    eyebrow: "What we believe",
    title: "Four quiet *promises.*",
    items: [
      { title: "Small on purpose", text: "Never more than 12 per class, so every student is seen and safely guided.", icon: "users" },
      { title: "Every age, every body", text: "From kids to grandparents — we adapt the practice, never the person.", icon: "heart" },
      { title: "Honest wellness", text: "Evidence-informed, never extreme. No fads, no supplements to sell.", icon: "shield" },
      { title: "Whole-person care", text: "Movement, food, mind and community, working together.", icon: "leaf" },
    ] as { title: string; text: string; icon: IconName }[],
  },
  team: {
    eyebrow: "Our teachers",
    title: "Meet the *team.*",
    note: "REPLACE with real names, photos and credentials.",
    items: [
      { name: "Asha Verma", role: "Founder · Hatha & Senior Yoga", bio: "E-RYT 500 with 15 years of teaching and a specialty in chair yoga and active ageing." },
      { name: "Kiran Mehta", role: "Vinyasa & Power Yoga", bio: "Former athlete who teaches strong, mindful flows with an emphasis on safe alignment." },
      { name: "Leena Joseph", role: "Women's Yoga & Yoga Nidra", bio: "Specialises in cycle-aware practice, restorative yoga and deep rest." },
      { name: "Dr. Mira Shah", role: "Nutrition Coach", bio: "Holistic nutrition coach focused on sustainable habits and women's wellness." },
    ],
  },
  cta: {
    eyebrow: "Come and say hello",
    title: "We'd love to *practise* with you.",
    text: "Start with a free class or a free wellness consultation — whichever feels right.",
    primary: { label: "Get Your Personalized Wellness Plan", href: "/nutrition#get-your-plan" } as Cta,
    secondary: { label: "Book a free trial class", href: "/contact?topic=trial" } as Cta,
  },
};
