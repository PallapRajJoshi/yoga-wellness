export type ImageRef = { src: string; alt: string };

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
};

export type Faq = { question: string; answer: string };

export type Cta = { label: string; href: string };

/** Icon names map to lucide icons in components/ui/Icon.tsx. */
export type IconName =
  | "leaf" | "flower" | "wind" | "brain" | "music" | "armchair" | "activity" | "heart" | "sun" | "moon"
  | "sparkles" | "users" | "baby" | "flame" | "waves" | "salad" | "apple" | "utensils" | "shield"
  | "handHeart" | "footprints" | "puzzle" | "building" | "tent" | "mountain" | "mic" | "sprout"
  | "scale" | "soup" | "droplets" | "smile" | "coffee" | "book" | "calendar" | "clock" | "star";
