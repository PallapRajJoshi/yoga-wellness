import type { NavLink } from "@/types";

export type NavItem = NavLink & { children?: (NavLink & { description?: string })[] };

export const classesMenu: (NavLink & { description: string })[] = [
  { label: "Schedule", href: "/classes#schedule", description: "This week's live classes" },
  { label: "Class styles", href: "/classes#styles", description: "Hatha, Vinyasa, Yin and more" },
  {
    label: "Private sessions",
    href: "/private-sessions",
    description: "1:1, couples and corporate",
  },
  { label: "Workshops", href: "/workshops", description: "Go deeper in 2 to 3 hours" },
];

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Classes", href: "/classes", children: classesMenu },
  { label: "Online Studio", href: "/online-studio" },
  { label: "Retreats", href: "/retreats" },
  { label: "Wellness", href: "/wellness" },
  { label: "Teachers", href: "/teachers" },
  { label: "Journal", href: "/journal" },
  { label: "Pricing", href: "/pricing" },
];

/** Featured card inside the Classes dropdown. */
export const classesMenuFeature = {
  eyebrow: "New here?",
  title: "Your first class is free",
  text: "Gentle, beginner-friendly classes every day, online or in Pokhara.",
  cta: "Find a class",
  href: "/classes#schedule",
  image: {
    src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=75",
    alt: "A woman practising a gentle seated stretch on a mat in soft daylight",
  },
};

export const aboutNav: NavLink[] = [
  { label: "Our story", href: "/about" },
  { label: "Teachers", href: "/teachers" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
];

export const bookNowLink: NavLink = { label: "Book now", href: "/classes#schedule" };

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Practise",
    links: [
      { label: "Classes", href: "/classes" },
      { label: "Online Studio", href: "/online-studio" },
      { label: "Private sessions", href: "/private-sessions" },
      { label: "Workshops", href: "/workshops" },
      { label: "Retreats", href: "/retreats" },
      { label: "Wellness", href: "/wellness" },
      { label: "Pricing", href: "/pricing" },
      { label: "Free 7-day plan", href: "/free-7-day-plan" },
    ],
  },
  {
    title: "About",
    links: [
      ...aboutNav,
      { label: "Journal", href: "/journal" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cancellation policy", href: "/cancellation-policy" },
    ],
  },
];
