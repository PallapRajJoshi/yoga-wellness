import type { FAQ, PricingPlan } from "@/types";

// SAMPLE PRICES in Indian rupees (INR): edit before launch.
export const pricingPlans: PricingPlan[] = [
  {
    id: "first-class",
    name: "First class free",
    description: "New to Wellness with Jayanti? Your first class is on us.",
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
    price: 600,
    altPrice: "₹500 in person in Gurugram",
    unit: "per online class",
    features: [
      "Any single live class",
      "Online or in our Gurugram studio",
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
    price: 5000,
    unit: "per pack",
    features: [
      "10 live classes (₹500 each)",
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
    price: 1200,
    yearlyPrice: 12000,
    unit: "per month",
    features: [
      "Unlimited live online classes",
      "On-demand library, 10 to 75 minutes",
      "One live workshop every month",
      "Beginner foundations course",
      "10% off retreats in India",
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
    price: 2400,
    unit: "from, per 60 min",
    features: [
      "Online or in person in Gurugram",
      "Any style, any level",
      "Personal practice plan",
      "Follow-up notes by email",
      "5-pack available for ₹11,000",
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
      "UPI, major cards and PayPal online, and cash, UPI or card at our Gurugram studio. All prices are in Indian rupees (INR).",
  },
  {
    question: "Do class packs expire?",
    answer:
      "The 10-Class Pack is valid for four months from your first class. Write to us if something comes up and we will do our best to help.",
  },
];
