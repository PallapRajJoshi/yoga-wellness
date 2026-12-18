/** Schedule level filter values. Class styles show a free-text level label instead. */
export type Level = "Beginner" | "All levels" | "Level 1" | "Level 1–2";
export type Mode = "Online" | "In person" | "Both";
export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
export type TimeOfDay = "Morning" | "Afternoon" | "Evening";

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface Step {
  title: string;
  text: string;
}

/* ---------- Classes ---------- */

export interface YogaClass {
  slug: string;
  name: string;
  /** One-line summary. */
  short: string;
  /** Full description, 80 to 120 words. */
  description: string;
  goodFor: string[];
  /** Display label, e.g. "All levels", "Level 1 to 2", "All trimesters". */
  level: string;
  durationMinutes: number;
  /** 1 = gentle, 3 = strong. Shown as leaf icons. */
  intensity: 1 | 2 | 3;
  whatToBring: string[];
  /** "What a class looks like", four steps. */
  flow: Step[];
  healthNote?: boolean;
  /** Extra note shown in addition to the standard health note. */
  extraNote?: string;
  image: ImageAsset;
}

/** @deprecated use YogaClass */
export type Class = YogaClass;

export interface ScheduleItem {
  id: string;
  day: DayKey;
  time: string; // 24h "HH:MM", India time (UTC+5:30)
  classSlug: string;
  teacherSlug: string;
  level: Level;
  mode: Mode;
  spacesLeft: number;
  durationMinutes: number;
  /** Optional custom title, e.g. the Sunday community class. */
  title?: string;
}

export type FocusIcon =
  "wind" | "moon" | "spine" | "stretch" | "dumbbell" | "sprout" | "baby" | "waves" | "sunrise";

export interface FocusArea {
  slug: string;
  title: string;
  description: string;
  icon: FocusIcon;
  classSlugs: string[];
}

/* ---------- Teachers ---------- */

export type TeacherStyle =
  "Hatha" | "Vinyasa" | "Yin" | "Prenatal" | "Meditation" | "Pranayama" | "Ayurveda" | "Sound";

export type TeacherHelperTag = "beginner" | "relax" | "energy";

export interface Teacher {
  slug: string;
  name: string;
  role: string;
  /** Styles as shown on badges. */
  styles: string[];
  /** Normalised styles used by the teacher filters. */
  filterStyles: TeacherStyle[];
  languages: string[];
  /** Leave out until confirmed. Hidden on the site when missing. */
  yearsTeaching?: number;
  training: string[];
  /** Short bio, about 40 words. */
  bio: string;
  /** "My approach", first person, 120 to 160 words. */
  approach: string[];
  quote: string;
  /** Leave out if there is nothing real to say. The block is hidden when missing. */
  favouritePractice?: Step;
  basedIn: string;
  image: ImageAsset;
  instagram: string;
  /** Matches for the "Find the right teacher" helper. */
  helperTags: TeacherHelperTag[];
  offersPrivate: boolean;
}

/* ---------- Retreats, workshops, wellness ---------- */

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface RoomOption {
  name: string;
  description: string;
  pricePerPerson: number;
}

export interface Retreat {
  slug: string;
  title: string;
  location: string;
  region: string;
  startDate: string; // ISO date
  endDate: string;
  nights: number;
  fromPrice: number;
  depositPercent: number;
  spacesLeft: number;
  capacity: number;
  summary: string;
  overview: string[];
  highlights: string[];
  goodFor: string[];
  image: ImageAsset;
  gallery: ImageAsset[];
  itinerary: ItineraryDay[];
  included: string[];
  notIncluded: string[];
  rooms: RoomOption[];
  teacherSlugs: string[];
  travel: string[];
  faqs: FAQ[];
  reviewIds: string[];
}

export interface Workshop {
  slug: string;
  title: string;
  date: string; // ISO date
  time: string; // "HH:MM" India time
  durationHours: number;
  price: number;
  mode: Mode;
  teacherSlug: string;
  summary: string;
  image: ImageAsset;
}

export type WellnessIcon = "leaf" | "bell" | "salad" | "moon" | "wind" | "compass";

export interface WellnessService {
  slug: string;
  title: string;
  icon: WellnessIcon;
  practitionerSlug: string;
  duration: string;
  price: number;
  /** e.g. "per session", "4-week programme" */
  priceUnit: string;
  mode: string;
  summary: string;
  whatItIs: string;
  steps: Step[];
  maySuitYouIf: string[];
  faqs: FAQ[];
  image: ImageAsset;
}

export interface PrivateSession {
  id: string;
  title: string;
  description: string;
  /** null means "on request" */
  price: number | null;
  unit: string;
  extra?: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

/* ---------- Pricing, testimonials, FAQs ---------- */

export type PlanId = "first-class" | "drop-in" | "ten-pack" | "membership" | "private";

export interface PricingPlan {
  id: PlanId;
  name: string;
  description: string;
  price: number;
  /** Total per year when billed yearly. */
  yearlyPrice?: number;
  /** Second price shown under the main one, e.g. "₹500 in person". */
  altPrice?: string;
  unit: string;
  features: string[];
  cta: string;
  href: string;
  highlighted?: boolean;
  badge?: string;
}

export type TestimonialType = "Classes" | "Online" | "Retreats";

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  country: string;
  /** What they did, e.g. "7-Day Himalayan Yoga Retreat". */
  classType: string;
  type: TestimonialType;
  rating: 5 | 4;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface FAQGroup {
  id: string;
  title: string;
  items: FAQ[];
}

/* ---------- Journal ---------- */

export type PostCategory = "Start here" | "Calm and breath" | "Himalayan retreats" | "Yoga at home";

export interface PostSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  /** The topic hub. */
  category: PostCategory;
  date: string;
  authorSlug: string;
  image: ImageAsset;
  tags: string[];
  intro: string;
  sections: PostSection[];
  tryClassSlug: string;
  healthNote?: boolean;
}

export interface GlossaryTerm {
  term: string;
  pronunciation?: string;
  definition: string;
}

/* ---------- Misc ---------- */

export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export type BenefitIcon = "leaf" | "move" | "sun" | "heart" | "globe" | "mountain";

export interface Benefit {
  title: string;
  text: string;
  icon: BenefitIcon;
}

/* ------------------------------------------------------------------
   Diet & Nutrition
   ------------------------------------------------------------------ */

export type NutritionIcon = "scale" | "trending" | "sprout" | "pie" | "leaf" | "dumbbell" | "heart";

export type FitnessGoal = "lose" | "gain" | "habits" | "balance" | "performance" | "wellbeing";

export type DietPreference = "Vegetarian" | "Vegan" | "Non-vegetarian";

export type ActivityLevel = "low" | "light" | "moderate" | "high";

export interface NutritionProgram {
  slug: string;
  title: string;
  summary: string;
  /** Who it suits, one line. */
  forWho: string;
  includes: string[];
  duration: string;
  icon: NutritionIcon;
  image: ImageAsset;
  /** Goals that point the plan finder to this program. */
  goals: FitnessGoal[];
}

export interface MealIdea {
  name: string;
  note: string;
  tags: DietPreference[];
}

export interface DailyMeal {
  id: "breakfast" | "lunch" | "dinner" | "snacks";
  label: string;
  intro: string;
  image: ImageAsset;
  ideas: MealIdea[];
}

export interface Nutrient {
  name: string;
  role: string;
  sources: string;
  tip: string;
}

export type RecipeCategory = "Breakfast" | "Lunch" | "Dinner" | "Snacks" | "Smoothies";

export interface Recipe {
  slug: string;
  title: string;
  category: RecipeCategory;
  summary: string;
  image: ImageAsset;
  prepMinutes: number;
  cookMinutes: number;
  serves: number;
  diet: DietPreference;
  ingredients: string[];
  steps: string[];
  /** Approximate values per serving. */
  nutrition: { calories: number; protein: number; carbs: number; fat: number; fibre: number };
  tip?: string;
}

export interface WellnessPlan {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  benefits: string[];
  duration: string;
  sessions: string;
  /** Yoga side and nutrition side of the plan. */
  yoga: string[];
  nutrition: string[];
  price: number;
  priceUnit: string;
  image: ImageAsset;
  featured?: boolean;
}

/* ------------------------------------------------------------------
   Jayanti personal wellness platform
   ------------------------------------------------------------------ */

/** Text that is still waiting for real details from the site owner. */
export interface EditableItem {
  text: string;
  /** true while this is a placeholder. Rendered with a "to be updated" style. */
  placeholder?: boolean;
}

export interface Profile {
  name: string;
  role: string;
  photo: ImageAsset;
  intro: string;
  story: EditableItem[];
  qualifications: EditableItem[];
  experience: EditableItem[];
  philosophy: string;
  approach: { title: string; text: string }[];
}

export type ServiceCategoryId = "yoga" | "nutrition" | "ageing" | "specialized";

export interface ServiceCategory {
  id: ServiceCategoryId;
  eyebrow: string;
  title: string;
  text: string;
  image: ImageAsset;
  items: NavLink[];
  cta: NavLink;
}

export type AssessmentFieldType = "text" | "number" | "select" | "chips" | "textarea" | "file";

export interface AssessmentField {
  name: string;
  label: string;
  type: AssessmentFieldType;
  required?: boolean;
  options?: string[];
  unit?: string;
  min?: number;
  max?: number;
  hint?: string;
  placeholder?: string;
}

export interface AssessmentSection {
  title: string;
  fields: AssessmentField[];
}

export type HealthProgramGroup = "Diet & Nutrition" | "Specialized Wellness" | "Healthy Ageing";

export interface HealthProgram {
  slug: string;
  title: string;
  group: HealthProgramGroup;
  summary: string;
  intro: string;
  image: ImageAsset;
  /** What Jayanti looks at together with you. */
  focus: string[];
  /** true when the program relates to a medical condition: needs professional review. */
  medical: boolean;
  assessment: AssessmentSection[];
}

export interface StructuredProgram {
  slug: string;
  months: number;
  title: string;
  description: string;
  bestFor: string;
  includes: string[];
  yoga: string;
  nutrition: string;
  consultations: string;
  /** Leave undefined until real prices are provided. */
  price?: string;
  featured?: boolean;
}

export interface ClientStory {
  name: string;
  /** Short context, e.g. "6-month program". */
  context: string;
  quote: string;
  /** Lifestyle changes the client describes in their own words. */
  highlights?: string[];
  photo?: ImageAsset;
  beforeAfter?: { before: ImageAsset; after: ImageAsset };
  videoUrl?: string;
  /** Must be true: written consent to publish, kept on file. */
  consentOnFile: true;
}

export interface Resource {
  title: string;
  text: string;
  icon:
    | "flower"
    | "apple"
    | "utensils"
    | "thermometer"
    | "activity"
    | "scale"
    | "sparkles"
    | "sunset"
    | "brain";
  href?: string;
  /** "soon" until real articles exist for this topic. */
  status: "available" | "soon";
}
