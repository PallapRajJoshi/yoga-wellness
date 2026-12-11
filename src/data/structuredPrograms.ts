import type { StructuredProgram } from "@/types";

/**
 * 1, 2, 4 and 6-month wellness programs.
 * `price` is intentionally left out: add it only when real prices are confirmed.
 * Session counts below are a suggested structure: edit them to match what Jayanti offers.
 */
export const structuredPrograms: StructuredProgram[] = [
  {
    slug: "1-month",
    months: 1,
    title: "1-Month Kickstart",
    description:
      "A focused first month to understand your body, build a routine and try new habits.",
    bestFor: "Getting started or a gentle reset",
    includes: [
      "Initial wellness assessment",
      "Personal yoga routine",
      "Starter nutrition plan",
      "WhatsApp support",
    ],
    yoga: "8 guided yoga sessions",
    nutrition: "Starter diet plan with weekly adjustments",
    consultations: "1 initial + 1 review consultation",
  },
  {
    slug: "2-month",
    months: 2,
    title: "2-Month Foundation",
    description: "Two months to settle into a steady practice and a balanced way of eating.",
    bestFor: "Building habits that last",
    includes: [
      "Everything in the 1-month program",
      "Meal planning support",
      "Recipe guide",
      "Progress check-ins",
    ],
    yoga: "16 guided yoga sessions",
    nutrition: "Personalised diet plan, updated every two weeks",
    consultations: "1 initial + 3 review consultations",
  },
  {
    slug: "4-month",
    months: 4,
    title: "4-Month Transformation",
    description:
      "A deeper journey for lasting lifestyle change, with regular reviews and close support.",
    bestFor: "Specific goals such as weight or specialized nutrition support",
    includes: [
      "Everything in the 2-month program",
      "Specialized nutrition support if needed",
      "Breathwork and meditation",
      "Monthly progress review",
    ],
    yoga: "32 guided yoga sessions",
    nutrition: "Personalised plan with fortnightly reviews",
    consultations: "1 initial + 7 review consultations",
    featured: true,
  },
  {
    slug: "6-month",
    months: 6,
    title: "6-Month Complete Wellness",
    description: "Our most complete program: long-term support for body, mind and everyday habits.",
    bestFor: "Complete lifestyle change with ongoing guidance",
    includes: [
      "Everything in the 4-month program",
      "Healthy ageing or family support if needed",
      "Seasonal plan updates",
      "Priority WhatsApp support",
    ],
    yoga: "48 guided yoga sessions",
    nutrition: "Fully personalised plan with regular reviews",
    consultations: "1 initial + 11 review consultations",
  },
];
