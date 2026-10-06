import {
  Activity, Apple, Armchair, BookOpen, Brain, Building2, Calendar, Clock, Coffee, Droplets, Flame, Flower2,
  Footprints, HandHeart, Heart, Leaf, Mic2, Moon, Mountain, Music, Puzzle, Salad, Scale, ShieldCheck, Smile,
  Soup, Sparkles, Sprout, Star, Sun, Tent, Users, Utensils, Waves, Wind, Baby, type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/data/types";

const map: Record<IconName, LucideIcon> = {
  leaf: Leaf, flower: Flower2, wind: Wind, brain: Brain, music: Music, armchair: Armchair, activity: Activity,
  heart: Heart, sun: Sun, moon: Moon, sparkles: Sparkles, users: Users, baby: Baby, flame: Flame, waves: Waves,
  salad: Salad, apple: Apple, utensils: Utensils, shield: ShieldCheck, handHeart: HandHeart, footprints: Footprints,
  puzzle: Puzzle, building: Building2, tent: Tent, mountain: Mountain, mic: Mic2, sprout: Sprout, scale: Scale,
  soup: Soup, droplets: Droplets, smile: Smile, coffee: Coffee, book: BookOpen, calendar: Calendar, clock: Clock,
  star: Star,
};

/** Data files reference icons by name so content never imports components. */
export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  const C = map[name];
  return <C className={className} aria-hidden="true" strokeWidth={1.6} />;
}
