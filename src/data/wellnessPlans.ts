import type { WellnessPlan } from "@/types";
import { unsplash } from "./site";

/** Combined Yoga + Nutrition programs. Prices are SAMPLE figures in Indian rupees (INR). */
export const wellnessPlansPage = {
  meta: {
    title: "Wellness Plans | Yoga and nutrition together",
    description:
      "Combined programs that pair live yoga classes with friendly nutrition guidance: weight management, mindful living, flexibility and more.",
  },
  eyebrow: "Wellness Plans",
  title: "Yoga and nutrition, working together",
  intro:
    "Our combined programs bring your mat and your plate into one simple routine, with a teacher and a nutrition guide who know your goals.",
  image: {
    src: unsplash("1576867757603-05b134ebc379", 2000),
    alt: "Friends sharing a table of healthy dishes together",
  },
  howItWorks: [
    {
      title: "Free intro call",
      text: "A 15-minute chat about your goals, routine and any health considerations.",
    },
    {
      title: "Your plan",
      text: "We match you with a teacher and nutrition guide and share a simple weekly rhythm.",
    },
    {
      title: "Practise and eat well",
      text: "Join live classes and try the meal ideas at your own pace.",
    },
    { title: "Check in", text: "Regular check-ins to adjust the plan as life changes." },
  ],
};

export const wellnessPlans: WellnessPlan[] = [
  {
    slug: "weight-management-yoga",
    title: "Weight Management & Yoga",
    tagline: "Steady habits on and off the mat",
    description:
      "Dynamic and gentle classes paired with a realistic eating plan focused on portions, regular meals and mindful eating.",
    benefits: [
      "More consistent daily movement",
      "Simple portion and meal planning skills",
      "Support to build habits that last",
    ],
    duration: "12 weeks",
    sessions: "3 live classes a week + fortnightly nutrition check-ins",
    yoga: ["Vinyasa and Hatha classes", "Short home practices for busy days"],
    nutrition: ["Weight Management program", "Balanced plate guide"],
    price: 10500,
    priceUnit: "for 12 weeks",
    image: {
      src: unsplash("1599901860904-17e6ed7083a0", 1400),
      alt: "A woman moving through a flowing yoga sequence in natural light",
    },
    featured: true,
  },
  {
    slug: "mindful-living",
    title: "Mindful Living Program",
    tagline: "Slow down, breathe and eat with attention",
    description:
      "Meditation, breathwork and Yin yoga combined with mindful eating practices to help you feel calmer and more present.",
    benefits: [
      "A daily calm-down routine",
      "More awareness of hunger and fullness",
      "Better wind-down habits before sleep",
    ],
    duration: "6 weeks",
    sessions: "2 live classes a week + 2 nutrition check-ins",
    yoga: ["Meditation and Pranayama", "Yin and Yoga Nidra"],
    nutrition: ["Mindful eating guide", "General Wellness Nutrition"],
    price: 6500,
    priceUnit: "for 6 weeks",
    image: {
      src: unsplash("1510894347713-fc3ed6fdf539", 1400),
      alt: "A person sitting cross-legged with eyes closed, breathing slowly",
    },
  },
  {
    slug: "healthy-lifestyle",
    title: "Healthy Lifestyle Program",
    tagline: "A fresh start for body and routine",
    description:
      "An all-round reset: regular yoga, better meal habits, hydration and sleep routines, built gently around your week.",
    benefits: [
      "Clear weekly routine for practice and meals",
      "Easy recipes and meal prep skills",
      "More energy for everyday life",
    ],
    duration: "8 weeks",
    sessions: "2 to 3 live classes a week + monthly check-ins",
    yoga: ["Hatha and Gentle Beginners classes", "Himalayan Morning Flow"],
    nutrition: ["Healthy Eating Habits program", "Recipe pack"],
    price: 7800,
    priceUnit: "for 8 weeks",
    image: {
      src: unsplash("1540189549336-e6e99c3679fe", 1400),
      alt: "A colourful salad with seeds and fresh vegetables on a dark plate",
    },
  },
  {
    slug: "flexibility-nutrition",
    title: "Flexibility & Nutrition Program",
    tagline: "Move more freely, fuel recovery",
    description:
      "Progressive stretching, mobility and Yin classes with nutrition guidance for recovery, hydration and steady energy.",
    benefits: [
      "Step-by-step flexibility progressions",
      "Recovery-friendly meal ideas",
      "A hydration routine that suits your activity",
    ],
    duration: "8 weeks",
    sessions: "3 live classes a week + fortnightly check-ins",
    yoga: ["Yin and mobility sessions", "Back Care for gentle support"],
    nutrition: ["Sports & Fitness Nutrition basics", "Hydration plan"],
    price: 8500,
    priceUnit: "for 8 weeks",
    image: {
      src: unsplash("1575052814086-f385e2e2ad1b", 1400),
      alt: "A student holding a gentle standing posture on a wooden studio floor",
    },
  },
  {
    slug: "complete-body-wellness",
    title: "Complete Body Wellness Program",
    tagline: "Our most complete combined journey",
    description:
      "Unlimited live classes, a private session each month and a personalised nutrition plan, with wellness sessions to support rest.",
    benefits: [
      "Full access to every live class style",
      "Monthly private yoga session",
      "Personalised nutrition plan with weekly support",
    ],
    duration: "12 weeks",
    sessions: "Unlimited live classes + monthly private + weekly check-ins",
    yoga: ["All live classes", "1 private session each month"],
    nutrition: ["Personalised nutrition plan", "One Yoga Nidra or sound session"],
    price: 19500,
    priceUnit: "for 12 weeks",
    image: {
      src: unsplash("1544367567-0f2fcb009e0b", 1400),
      alt: "A woman practising a gentle seated stretch on a mat in soft daylight",
    },
  },
];

export const getWellnessPlan = (slug: string) => wellnessPlans.find((p) => p.slug === slug);
