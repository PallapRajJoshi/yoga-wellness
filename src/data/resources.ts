import type { Resource } from "@/types";

/**
 * Educational resource topics. Topics with existing content link to it; the rest
 * show as "coming soon" until real, reviewed articles are written.
 */
export const resources: Resource[] = [
  {
    title: "Yoga Articles",
    text: "Beginner guides, home practice and breathing techniques.",
    icon: "flower",
    href: "/journal",
    status: "available",
  },
  {
    title: "Nutrition Articles",
    text: "Daily nutrition guide, balanced plates and the basics of nutrients.",
    icon: "apple",
    href: "/nutrition#daily-guide",
    status: "available",
  },
  {
    title: "Healthy Recipes",
    text: "Quick, wholesome recipes with nutrition information.",
    icon: "utensils",
    href: "/nutrition#recipes",
    status: "available",
  },
  {
    title: "Weight Management",
    text: "Realistic, sustainable approaches to a healthy weight.",
    icon: "scale",
    href: "/health-programs/weight-loss",
    status: "available",
  },
  {
    title: "Healthy Ageing",
    text: "Mobility, balance, nutrition and confidence in later life.",
    icon: "sunset",
    href: "/health-programs/healthy-ageing",
    status: "available",
  },
  {
    title: "Thyroid Awareness",
    text: "Understanding thyroid health and everyday habits.",
    icon: "thermometer",
    status: "soon",
  },
  {
    title: "Fatty Liver Education",
    text: "What a fatty liver diagnosis means for daily food and activity.",
    icon: "activity",
    status: "soon",
  },
  {
    title: "Skin and Hair Nutrition",
    text: "How food, water and sleep relate to skin and hair.",
    icon: "sparkles",
    status: "soon",
  },
  {
    title: "Brain Wellness",
    text: "Habits that support focus, memory and a calm mind.",
    icon: "brain",
    status: "soon",
  },
];
