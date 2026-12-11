import type { FAQ, PricingPlan } from "@/types";

// SAMPLE PRICES in USD: edit before launch.
export const pricingPlans: PricingPlan[] = [
  {
    id: "first-class",
    name: "First class free",
    description: "New to YogaWellness? Your first class is on us.",
    price: 0,
    unit: "for new students",
    features: [
      "Any live class, online or in person",
      "No card needed to book",
      "A short welcome chat with your teacher",
      "Beginner-friendly options in every class",
      "Personal class suggestions afterwards",
    ],
    cta: "Book your free class",
    href: "/classes",
  },
  {
    id: "drop-in",
    name: "Drop-in",
    description: "One class, whenever it suits you.",
    price: 15,
    altPrice: "$12 in person in Pokhara",
    unit: "per online class",
    features: [
      "Any single live class",
      "Online or in our Pokhara studio",
      "Props provided in person",
      "Valid for 30 days",
      "No commitment",
    ],
    cta: "Book a class",
    href: "/classes",
  },
  {
    id: "ten-pack",
    name: "10-Class Pack",
    description: "For a steady weekly rhythm, at your own pace.",
    price: 120,
    unit: "per pack",
    features: [
      "10 live classes ($12 each)",
      "Online or in person",
      "Valid for 4 months",
      "Mix any styles and teachers",
      "Share with a friend",
      "Pause for travel or illness",
    ],
    cta: "Get the pack",
    href: "/contact?topic=classes",
  },
  {
    id: "membership",
    name: "Online Membership",
    description: "Unlimited live classes and the full on-demand library.",
    price: 29,
    yearlyPrice: 290,
    unit: "per month",
    features: [
      "Unlimited live online classes",
      "On-demand library, 10 to 75 minutes",
      "One live workshop every month",
      "Beginner foundations course",
      "10% off retreats in Nepal",
      "7-day free trial",
      "Cancel any time",
    ],
    cta: "Start 7-day free trial",
    href: "/online-studio",
    highlighted: true,
    badge: "Most loved",
  },
  {
    id: "private",
    name: "Private 1:1",
    description: "A session shaped entirely around you.",
    price: 55,
    unit: "from, per 60 min",
    features: [
      "Online or in person in Pokhara",
      "Any style, any level",
      "Personal practice plan",
      "Follow-up notes by email",
      "5-pack available for $250",
    ],
    cta: "Explore private sessions",
    href: "/private-sessions",
  },
];

export const retreatDepositNote =
  "Retreats are reserved with a 25% deposit. The balance is due 60 days before arrival. Retreat prices are listed on each retreat page.";

export const pricingFaqs: FAQ[] = [
  {
    question: "Can I try before I commit?",
    answer:
      "Yes. Your first class is free, the Online Membership starts with a 7-day free trial, and our free 7-day morning plan costs nothing at all.",
  },
  {
    question: "Can I pause my membership?",
    answer:
      "Yes, you can pause for up to two months a year, for travel, illness or simply life. Just send us a message.",
  },
  {
    question: "Which payment methods do you accept?",
    answer:
      "Major cards and PayPal online, and cash or card at our Pokhara studio. All prices are in US dollars.",
  },
  {
    question: "Do class packs expire?",
    answer:
      "The 10-Class Pack is valid for four months from your first class. Write to us if something comes up and we will do our best to help.",
  },
];
