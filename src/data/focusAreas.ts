import type { FocusArea } from "@/types";

export const focusAreas: FocusArea[] = [
  {
    slug: "stress-relief",
    title: "Stress relief",
    description: "Slow breath and soft movement to help you unwind.",
    icon: "wind",
    classSlugs: ["yin", "yoga-nidra", "meditation"],
  },
  {
    slug: "better-sleep",
    title: "Better sleep",
    description: "Quiet evening practices that support a calmer bedtime routine.",
    icon: "moon",
    classSlugs: ["yoga-nidra", "yin"],
  },
  {
    slug: "back-care",
    title: "Back care",
    description: "Gentle mobility for a back that sits all day.",
    icon: "spine",
    classSlugs: ["back-care", "gentle-beginners"],
  },
  {
    slug: "flexibility",
    title: "Flexibility",
    description: "Patient stretching that meets you where you are.",
    icon: "stretch",
    classSlugs: ["yin", "hatha"],
  },
  {
    slug: "strength",
    title: "Strength",
    description: "Steady, breath-linked flows that build strength over time.",
    icon: "dumbbell",
    classSlugs: ["vinyasa", "himalayan-morning-flow"],
  },
  {
    slug: "beginners",
    title: "Beginners",
    description: "Learn the basics step by step, at your own pace.",
    icon: "sprout",
    classSlugs: ["gentle-beginners", "hatha"],
  },
  {
    slug: "prenatal",
    title: "Prenatal",
    description: "Supportive yoga for every stage of pregnancy.",
    icon: "baby",
    classSlugs: ["prenatal"],
  },
  {
    slug: "breath-and-calm",
    title: "Breath and calm",
    description: "Traditional breathwork and simple meditation.",
    icon: "waves",
    classSlugs: ["pranayama", "meditation"],
  },
  {
    slug: "morning-energy",
    title: "Morning energy",
    description: "Short sunrise flows to start the day bright.",
    icon: "sunrise",
    classSlugs: ["himalayan-morning-flow", "vinyasa"],
  },
];

export const getFocusArea = (slug: string) => focusAreas.find((f) => f.slug === slug);
