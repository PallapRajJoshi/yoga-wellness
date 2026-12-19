import type { NavLink } from "@/types";

export type MenuFeature = {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  image: { src: string; alt: string };
};

export type NavItem = NavLink & {
  children?: (NavLink & { description?: string })[];
  /** Optional image card shown beside the dropdown links. */
  feature?: MenuFeature;
};

export const classesMenu: (NavLink & { description: string })[] = [
  { label: "Schedule", href: "/classes#schedule", description: "This week's live classes" },
  { label: "Class styles", href: "/classes#styles", description: "Hatha, Vinyasa, Yin and more" },
  {
    label: "Private sessions",
    href: "/private-sessions",
    description: "1:1, couples and corporate",
  },
  { label: "Workshops", href: "/workshops", description: "Go deeper in 2 to 3 hours" },
  { label: "Online Studio", href: "/online-studio", description: "Live and on-demand from home" },
  { label: "Retreats", href: "/retreats", description: "Yoga holidays in India" },
];

export const nutritionMenu: (NavLink & { description: string })[] = [
  {
    label: "Nutrition programs",
    href: "/nutrition#programs",
    description: "Weight, habits, plant-based and more",
  },
  {
    label: "Plan finder",
    href: "/nutrition#plan-finder",
    description: "Find a plan that suits you",
  },
  {
    label: "Daily nutrition guide",
    href: "/nutrition#daily-guide",
    description: "Meals, snacks and hydration",
  },
  {
    label: "Healthy recipes",
    href: "/nutrition#recipes",
    description: "Quick, wholesome and tasty",
  },
  {
    label: "Specialized support",
    href: "/services#specialized",
    description: "Thyroid, fatty liver, PCOS and more",
  },
];

export const plansMenu: (NavLink & { description: string })[] = [
  {
    label: "1 to 6-month programs",
    href: "/wellness-plans#programs",
    description: "Structured yoga and nutrition",
  },
  {
    label: "Combined plans",
    href: "/wellness-plans#plans",
    description: "Yoga and nutrition together",
  },
  {
    label: "Healthy ageing",
    href: "/health-programs/healthy-ageing",
    description: "Mobility, brain wellness, memory",
  },
  { label: "All services", href: "/services", description: "Everything we offer" },
  { label: "Wellness sessions", href: "/wellness", description: "Ayurveda, sound and Yoga Nidra" },
  { label: "Pricing", href: "/pricing", description: "Memberships and class packs" },
];

export const aboutMenu: (NavLink & { description: string })[] = [
  { label: "Meet Jayanti", href: "/#meet-jayanti", description: "Your yoga and nutrition guide" },
  { label: "Our story", href: "/about", description: "How Wellness with Jayanti began" },
  { label: "Resources", href: "/resources", description: "Articles, recipes and guides" },
  { label: "Teachers", href: "/teachers", description: "Meet our team" },
  { label: "Testimonials", href: "/testimonials", description: "What students say" },
  { label: "Journal", href: "/journal", description: "Articles, guides and glossary" },
  { label: "FAQ", href: "/faq", description: "Answers to common questions" },
];

/** Featured card inside the Yoga Programs dropdown. */
export const classesMenuFeature: MenuFeature = {
  eyebrow: "New here?",
  title: "Your first class is free",
  text: "Gentle, beginner-friendly classes every day, online or in Gurugram.",
  cta: "Find a class",
  href: "/classes#schedule",
  image: {
    src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=75",
    alt: "A woman practising a gentle seated stretch on a mat in soft daylight",
  },
};

export const nutritionMenuFeature: MenuFeature = {
  eyebrow: "New",
  title: "Find your nutrition plan",
  text: "Answer a few questions and get a suggested program in under a minute.",
  cta: "Try the plan finder",
  href: "/nutrition#plan-finder",
  image: {
    src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=75",
    alt: "A rainbow bowl of avocado, chickpeas and fresh vegetables",
  },
};

export const plansMenuFeature: MenuFeature = {
  eyebrow: "Start here",
  title: "Free wellness consultation",
  text: "Talk to Jayanti about your goals before choosing a program.",
  cta: "Book free consultation",
  href: "/consultation",
  image: {
    src: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=600&q=75",
    alt: "A woman moving through a flowing yoga sequence in natural light",
  },
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Yoga Programs", href: "/classes", children: classesMenu, feature: classesMenuFeature },
  {
    label: "Diet & Nutrition",
    href: "/nutrition",
    children: nutritionMenu,
    feature: nutritionMenuFeature,
  },
  {
    label: "Wellness Plans",
    href: "/wellness-plans",
    children: plansMenu,
    feature: plansMenuFeature,
  },
  { label: "About Us", href: "/about", children: aboutMenu },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/** Sign-in for the admin area. Only accounts listed as admins can get in. */
export const loginLink: NavLink = { label: "Login", href: "/admin/login" };

export const aboutNav: NavLink[] = [
  { label: "Our story", href: "/about" },
  { label: "Teachers", href: "/teachers" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
];

export const bookNowLink: NavLink = { label: "Free consultation", href: "/consultation" };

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
    title: "Nourish",
    links: [
      { label: "Diet & Nutrition", href: "/nutrition" },
      { label: "Nutrition plan finder", href: "/nutrition#plan-finder" },
      { label: "Healthy recipes", href: "/nutrition#recipes" },
      { label: "Wellness Plans", href: "/wellness-plans" },
      { label: "Specialized support", href: "/services#specialized" },
      { label: "Healthy ageing", href: "/health-programs/healthy-ageing" },
      { label: "Free consultation", href: "/consultation" },
      { label: "Resources", href: "/resources" },
    ],
  },
  {
    title: "About",
    links: [
      ...aboutNav,
      { label: "Journal", href: "/journal" },
      { label: "Blog", href: "/blog" },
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
