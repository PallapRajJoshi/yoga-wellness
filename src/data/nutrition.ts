import type {
  ActivityLevel,
  DailyMeal,
  DietPreference,
  FitnessGoal,
  Nutrient,
  NutritionProgram,
} from "@/types";
import { unsplash } from "./site";

/**
 * Diet & Nutrition content. All guidance here is general wellness information, not
 * medical or dietetic advice. Never use the words cure, treat, heal, detox or guaranteed.
 */

export const nutritionPage = {
  meta: {
    title: "Diet & Nutrition | Healthy eating with Wellness with Jayanti",
    description:
      "Nutrition programs, a simple plan finder, a daily eating guide and easy plant-forward recipes that pair naturally with your yoga practice.",
  },
  eyebrow: "Diet & Nutrition",
  title: "Nourish the body your yoga is building",
  intro:
    "Simple, seasonal food habits inspired by Himalayan kitchens. Explore programs, find a plan that fits your life and cook something good tonight.",
  image: {
    src: unsplash("1498837167922-ddd27525d352", 2000),
    alt: "Colourful bowls of fresh vegetables, grains and pulses laid out on a table",
  },
  programs: {
    eyebrow: "Nutrition programs",
    title: "Find the support that fits your goal",
    text: "Each program is guided by our nutrition team in friendly one-to-one check-ins, online or in Gurugram.",
  },
  finder: {
    eyebrow: "Personalised plan finder",
    title: "Tell us about you, we will point you to a plan",
    text: "Answer a few short questions and we will suggest the program and eating style that fits you best. A real person on our team then shapes it with you.",
  },
  guide: {
    eyebrow: "Daily nutrition guide",
    title: "A gentle shape for your day",
    text: "No strict rules, just ideas for balanced plates that keep you steady from morning practice to evening rest.",
  },
  recipes: {
    eyebrow: "Healthy recipes",
    title: "Easy recipes from our kitchen",
    text: "Quick, wholesome and mostly plant-based. Every recipe lists time, ingredients and approximate nutrition per serving.",
  },
  disclaimer:
    "Our nutrition guidance is general wellness information to support healthy habits. It is not a medical diagnosis or treatment and does not replace advice from your doctor or a registered dietitian.",
};

/**
 * "Real plates" showcase on the Nutrition page. Photos are everyday meals; captions describe
 * only what is visible and make no health claims.
 */
export const nutritionPlates = {
  eyebrow: "Real food, real plates",
  title: "Simple plates you can make at home",
  text: "Familiar grains, pulses, greens and sprouts, put together without fuss. No special ingredients and no strict rules.",
  plates: [
    {
      title: "The everyday thali",
      text: "Whole-wheat roti, a bowl of dal and sautéed greens, with cool cucumber on the side.",
      tags: ["Roti", "Dal", "Leafy greens", "Cucumber"],
      image: {
        src: "/images/meal-thali.jpg",
        alt: "A brass thali holding a whole-wheat roti, a small bowl of dal and sautéed green leafy vegetables, with a plate of sliced cucumber beside it on a dark wooden table",
      },
    },
    {
      title: "Sprout crunch bowl",
      text: "Sprouted moong with cucumber, tomato, nuts and seeds. Fresh, crunchy and ready in minutes.",
      tags: ["Sprouted moong", "Cucumber", "Tomato", "Nuts & seeds"],
      image: {
        src: "/images/meal-sprout-bowl.jpg",
        alt: "A white bowl of sprouted moong salad with chopped cucumber, tomato, nuts, seeds and white cubes, on a green patterned mat",
      },
    },
  ],
};

export const nutritionPrograms: NutritionProgram[] = [
  {
    slug: "weight-management",
    title: "Weight Management",
    summary:
      "Sustainable habits around portions, regular meals and mindful eating, with no crash diets or banned foods.",
    forWho: "Anyone who wants a steady, kind approach to a healthier weight.",
    includes: ["Starter habit plan", "Portion guide with everyday plates", "Fortnightly check-ins"],
    duration: "12 weeks",
    icon: "scale",
    image: {
      src: unsplash("1543339308-43e59d6b73a6", 1200),
      alt: "A light, colourful salad served on a white plate",
    },
    goals: ["lose"],
  },
  {
    slug: "weight-gain",
    title: "Weight Gain Plans",
    summary:
      "Nutrient-dense meals and snacks that add energy in a comfortable way, built around foods you enjoy.",
    forWho: "People who find it hard to eat enough or want to build strength.",
    includes: ["Energy-rich meal ideas", "Easy snack plan", "Strength-friendly yoga pairing"],
    duration: "8 to 12 weeks",
    icon: "trending",
    image: {
      src: unsplash("1546069901-ba9599a7e63c", 1200),
      alt: "A hearty bowl of grains, tofu, egg and colourful vegetables",
    },
    goals: ["gain"],
  },
  {
    slug: "healthy-eating-habits",
    title: "Healthy Eating Habits",
    summary:
      "Small changes that last: regular meal times, more vegetables, simple meal prep and eating without screens.",
    forWho: "Busy people who want a simple place to start.",
    includes: ["Weekly habit focus", "Meal prep basics", "Shopping list templates"],
    duration: "6 weeks",
    icon: "sprout",
    image: {
      src: unsplash("1505576399279-565b52d4ac71", 1200),
      alt: "A layered salad in a glass jar ready for lunch on the go",
    },
    goals: ["habits"],
  },
  {
    slug: "balanced-diet",
    title: "Balanced Diet Plans",
    summary:
      "Learn to build plates with the right mix of protein, whole grains, vegetables and healthy fats.",
    forWho: "Anyone wanting more steady energy through the day.",
    includes: ["Balanced plate guide", "Two-week sample menu", "Monthly check-in"],
    duration: "8 weeks",
    icon: "pie",
    image: {
      src: unsplash("1606787366850-de6330128bfc", 1200),
      alt: "A wide spread of fruit, vegetables, nuts and grains seen from above",
    },
    goals: ["balance"],
  },
  {
    slug: "plant-based-nutrition",
    title: "Plant-Based Nutrition",
    summary:
      "Move toward vegetarian or vegan eating with confidence, with plenty of protein, iron and flavour.",
    forWho: "New and long-time vegetarians and vegans.",
    includes: ["Plant protein guide", "Dal, grain and greens recipes", "Fortnightly check-ins"],
    duration: "8 weeks",
    icon: "leaf",
    image: {
      src: unsplash("1512621776951-a57141f2eefd", 1200),
      alt: "A rainbow bowl of avocado, chickpeas, sweet potato and fresh vegetables",
    },
    goals: ["balance", "wellbeing"],
  },
  {
    slug: "sports-fitness-nutrition",
    title: "Sports & Fitness Nutrition",
    summary:
      "Fuel training, trekking and active practice with well-timed meals, protein and hydration.",
    forWho: "Runners, trekkers, gym-goers and dynamic yoga students.",
    includes: ["Pre and post-activity meal guide", "Hydration plan", "Weekly check-ins"],
    duration: "8 weeks",
    icon: "dumbbell",
    image: {
      src: unsplash("1467003909585-2f8a72700288", 1200),
      alt: "A piece of salmon with fresh vegetables on a plate",
    },
    goals: ["performance", "gain"],
  },
  {
    slug: "general-wellness-nutrition",
    title: "General Wellness Nutrition",
    summary:
      "A friendly reset for everyday wellbeing: more colour, regular meals, good sleep habits and mindful eating.",
    forWho: "Anyone who simply wants to feel more balanced day to day.",
    includes: ["Wellbeing check-in", "Seasonal eating guide", "Monthly follow-up"],
    duration: "4 weeks",
    icon: "heart",
    image: {
      src: unsplash("1607532941433-304659e8198a", 1200),
      alt: "A fresh green salad with tomatoes in a white bowl",
    },
    goals: ["wellbeing", "habits"],
  },
];

export const getNutritionProgram = (slug: string) => nutritionPrograms.find((p) => p.slug === slug);

export const dailyMeals: DailyMeal[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    intro:
      "Something warm with protein and fibre after morning practice keeps you steady until lunch.",
    image: {
      src: unsplash("1494390248081-4e521a5940db", 1200),
      alt: "A breakfast table with oats, fresh fruit and avocado",
    },
    ideas: [
      {
        name: "Masala oats",
        note: "Oats cooked with vegetables, cumin and a squeeze of lemon.",
        tags: ["Vegetarian", "Vegan"],
      },
      {
        name: "Overnight oats and fruit",
        note: "Oats soaked in milk or a plant drink, topped with seeds.",
        tags: ["Vegetarian", "Vegan"],
      },
      {
        name: "Vegetable omelette",
        note: "Two eggs, spinach and tomato with wholegrain toast.",
        tags: ["Vegetarian", "Non-vegetarian"],
      },
      {
        name: "Moong dal chilla",
        note: "Savoury lentil pancakes with mint chutney.",
        tags: ["Vegetarian", "Vegan"],
      },
    ],
  },
  {
    id: "lunch",
    label: "Lunch",
    intro:
      "Make lunch your biggest meal: half vegetables, a quarter protein and a quarter whole grains.",
    image: {
      src: unsplash("1547592180-85f173990554", 1200),
      alt: "A quinoa and vegetable bowl with herbs on a light table",
    },
    ideas: [
      {
        name: "Dal bhat tarkari",
        note: "Lentils, rice and seasonal vegetables, a comforting everyday classic.",
        tags: ["Vegetarian", "Vegan"],
      },
      {
        name: "Grain bowl",
        note: "Quinoa or brown rice, roasted vegetables, chickpeas and greens.",
        tags: ["Vegetarian", "Vegan"],
      },
      {
        name: "Chicken and vegetable wrap",
        note: "Wholewheat roti, grilled chicken, salad and yoghurt.",
        tags: ["Non-vegetarian"],
      },
      {
        name: "Paneer tikka salad",
        note: "Grilled paneer on crunchy greens with lemon.",
        tags: ["Vegetarian"],
      },
    ],
  },
  {
    id: "dinner",
    label: "Dinner",
    intro: "Keep dinner lighter and earlier, ideally two to three hours before sleep.",
    image: {
      src: unsplash("1585937421612-70a008356fbe", 1200),
      alt: "Bowls of warm curry and rice served together",
    },
    ideas: [
      {
        name: "Vegetable khichdi",
        note: "Rice and moong dal cooked soft with ginger and turmeric.",
        tags: ["Vegetarian", "Vegan"],
      },
      {
        name: "Lentil soup and toast",
        note: "A bowl of tomato and red lentil soup.",
        tags: ["Vegetarian", "Vegan"],
      },
      {
        name: "Baked fish and greens",
        note: "Fish with steamed vegetables and a little rice.",
        tags: ["Non-vegetarian"],
      },
      {
        name: "Tofu stir-fry",
        note: "Tofu, vegetables and noodles in a light sauce.",
        tags: ["Vegetarian", "Vegan"],
      },
    ],
  },
  {
    id: "snacks",
    label: "Healthy snacks",
    intro: "A small snack between meals can stop energy dips. Pair fibre with a little protein.",
    image: {
      src: unsplash("1490818387583-1baba5e638af", 1200),
      alt: "Fresh berries, citrus and rhubarb arranged on a white surface",
    },
    ideas: [
      {
        name: "Roasted chana",
        note: "A handful of roasted chickpeas.",
        tags: ["Vegetarian", "Vegan"],
      },
      {
        name: "Fruit and nuts",
        note: "An apple or banana with a few almonds.",
        tags: ["Vegetarian", "Vegan"],
      },
      {
        name: "Yoghurt and seeds",
        note: "Plain yoghurt with berries and flax seeds.",
        tags: ["Vegetarian"],
      },
      {
        name: "Boiled egg and cucumber",
        note: "Simple, filling and portable.",
        tags: ["Non-vegetarian"],
      },
    ],
  },
];

export const hydration = {
  title: "Hydration",
  intro:
    "Most adults do well with around 6 to 8 glasses of fluid a day, more in heat, at altitude or when you are active.",
  image: {
    src: unsplash("1523362628745-0c100150b504", 1200),
    alt: "A clear bottle of water on a table in soft light",
  },
  tips: [
    "Start the day with a glass of warm water",
    "Keep a bottle on your mat and desk",
    "Herbal teas and soups count too",
    "Pale yellow urine is a simple sign you are drinking enough",
    "Sip water around practice rather than gulping during it",
  ],
};

export const nutrients: Nutrient[] = [
  {
    name: "Protein",
    role: "Builds and repairs muscles and supports feeling full.",
    sources: "Lentils, beans, tofu, paneer, eggs, yoghurt, fish, chicken.",
    tip: "Include a source at every meal.",
  },
  {
    name: "Carbohydrates",
    role: "The body's main energy source, for practice and for the brain.",
    sources: "Whole grains, oats, brown rice, millet, fruit, vegetables.",
    tip: "Choose whole grains over refined most of the time.",
  },
  {
    name: "Healthy fats",
    role: "Help absorb vitamins A, D, E and K and keep meals satisfying.",
    sources: "Nuts, seeds, avocado, olive and mustard oil, ghee in moderation.",
    tip: "A small handful of nuts a day is plenty.",
  },
  {
    name: "Vitamins",
    role: "Support energy, skin, eyesight and everyday body processes.",
    sources: "Colourful vegetables, leafy greens, citrus and seasonal fruit.",
    tip: "Aim for several colours on your plate.",
  },
  {
    name: "Minerals",
    role: "Calcium, iron and magnesium support bones, blood and muscles.",
    sources: "Leafy greens, dairy or fortified drinks, pulses, seeds.",
    tip: "Pair iron-rich foods with vitamin C, like lemon on dal.",
  },
];

/* ---------------- Plan finder options ---------------- */

export const goalOptions: { value: FitnessGoal; label: string }[] = [
  { value: "lose", label: "Manage my weight" },
  { value: "gain", label: "Gain weight or strength" },
  { value: "habits", label: "Build healthier habits" },
  { value: "balance", label: "Eat a more balanced diet" },
  { value: "performance", label: "Fuel sport and fitness" },
  { value: "wellbeing", label: "Feel better day to day" },
];

export const dietOptions: DietPreference[] = ["Vegetarian", "Vegan", "Non-vegetarian"];

export const activityOptions: { value: ActivityLevel; label: string; hint: string }[] = [
  { value: "low", label: "Mostly sitting", hint: "Little regular exercise" },
  { value: "light", label: "Lightly active", hint: "Walks or gentle yoga 1 to 3 days a week" },
  { value: "moderate", label: "Active", hint: "Exercise 3 to 5 days a week" },
  { value: "high", label: "Very active", hint: "Hard training or physical work most days" },
];

export const allergyOptions = ["Gluten", "Dairy", "Nuts", "Eggs", "Soy", "Shellfish"] as const;

/** Short, general eating-style notes shown in the plan finder result. */
export const dietStyleNotes: Record<DietPreference, string> = {
  Vegetarian:
    "Build meals around dal, beans, paneer, yoghurt and whole grains, with plenty of vegetables.",
  Vegan:
    "Combine lentils, beans, tofu, nuts and seeds for protein, and ask us about vitamin B12 and iron.",
  "Non-vegetarian":
    "Enjoy fish, eggs and lean meats in moderate portions alongside a generous share of plants.",
};

export const activityNotes: Record<ActivityLevel, string> = {
  low: "Start with regular meal times and a short daily walk or gentle yoga.",
  light: "Keep portions steady and add a protein-rich snack on practice days.",
  moderate: "Plan a balanced meal or snack within an hour or two after exercise.",
  high: "You will likely need larger portions and extra fluids. We will tailor this with you.",
};
