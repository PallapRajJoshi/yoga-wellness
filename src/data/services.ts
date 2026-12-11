import type { ServiceCategory } from "@/types";
import { unsplash } from "./site";

/** The four service categories on the home page and /services. */
export const serviceCategories: ServiceCategory[] = [
  {
    id: "yoga",
    eyebrow: "A",
    title: "Yoga & Meditation",
    text: "Live classes and personal sessions for strength, flexibility, calm and better breathing.",
    image: {
      src: unsplash("1599901860904-17e6ed7083a0", 1400),
      alt: "A woman moving through a flowing yoga sequence in natural light",
    },
    items: [
      { label: "Yoga Classes", href: "/classes" },
      { label: "Meditation", href: "/classes/meditation" },
      { label: "Breathing Exercises", href: "/classes/pranayama" },
      { label: "Flexibility", href: "/classes/yin" },
      { label: "Stress Management", href: "/classes/yoga-nidra" },
    ],
    cta: { label: "Explore yoga", href: "/classes" },
  },
  {
    id: "nutrition",
    eyebrow: "B",
    title: "Diet & Nutrition",
    text: "Personal eating plans, meal planning and healthy recipes built around the food you love.",
    image: {
      src: unsplash("1512621776951-a57141f2eefd", 1400),
      alt: "A rainbow bowl of avocado, chickpeas, sweet potato and fresh vegetables",
    },
    items: [
      { label: "Weight Loss", href: "/health-programs/weight-loss" },
      { label: "Weight Gain", href: "/health-programs/weight-gain" },
      { label: "Personalised Diet Plans", href: "/health-programs/general-nutrition" },
      { label: "Healthy Eating", href: "/nutrition#programs" },
      { label: "Balanced Nutrition", href: "/nutrition#daily-guide" },
      { label: "Meal Planning", href: "/nutrition#plan-finder" },
      { label: "Healthy Recipes", href: "/nutrition#recipes" },
    ],
    cta: { label: "Explore nutrition", href: "/nutrition" },
  },
  {
    id: "ageing",
    eyebrow: "C",
    title: "Healthy Ageing",
    text: "Gentle movement, brain wellness and nourishing food for older adults and their families.",
    image: {
      src: unsplash("1559234938-b60fff04894d", 1400),
      alt: "An older couple walking arm in arm along a leafy garden path",
    },
    items: [
      { label: "Elderly Care", href: "/health-programs/healthy-ageing" },
      { label: "Brain Wellness", href: "/health-programs/healthy-ageing" },
      { label: "Memory Support", href: "/health-programs/healthy-ageing" },
      { label: "Mobility and Flexibility", href: "/health-programs/healthy-ageing" },
      { label: "Healthy Ageing Programs", href: "/health-programs/healthy-ageing" },
    ],
    cta: { label: "Healthy ageing", href: "/#healthy-ageing" },
  },
  {
    id: "specialized",
    eyebrow: "D",
    title: "Specialized Wellness",
    text: "Nutrition and lifestyle support for specific health concerns, always alongside your doctor's care.",
    image: {
      src: unsplash("1540189549336-e6e99c3679fe", 1400),
      alt: "A colourful salad with seeds and fresh vegetables on a dark plate",
    },
    items: [
      { label: "Thyroid Nutrition Support", href: "/health-programs/thyroid" },
      { label: "Fatty Liver Nutrition Support", href: "/health-programs/fatty-liver" },
      { label: "Diabetes-Friendly Nutrition", href: "/health-programs/diabetes-friendly" },
      { label: "PCOS / PCOD Nutrition", href: "/health-programs/pcos-pcod" },
      { label: "Skin Health", href: "/health-programs/skin-hair" },
      { label: "Hair Health", href: "/health-programs/skin-hair" },
      { label: "Digestive Health", href: "/health-programs/digestive-health" },
    ],
    cta: { label: "All specialized programs", href: "/services#specialized" },
  },
];
