import type { Cta, Faq, IconName, ImageRef, Testimonial } from "./types";

export type PlanStep = {
  id: string;
  title: string;
  question: string;
  type: "choice" | "lifestyle" | "preferences" | "contact";
  multiple?: boolean;
  options?: string[];
  activity?: string[];
  schedule?: string[];
  sleep?: string[];
  diet?: string[];
  cuisines?: string[];
  notesLabel?: string;
};

export const DISCLAIMER = "Wellness guidance, not a substitute for medical advice.";

export const nutrition = {
  seo: {
    title: "Personalized Nutrition & Weight Management Plans",
    description:
      "Personalized diet plans, weight management, healthy weight gain and women's wellness nutrition for PCOS, PCOD, thyroid and hormonal health — built around your food and routine.",
  },
  disclaimer: DISCLAIMER,

  hero: {
    eyebrow: "Nutrition & weight management",
    title: "Food that fits your *life,* not the other way around.",
    text: "Personalized, culturally familiar nutrition plans for steady weight, lasting energy and hormonal wellbeing — built with you, adjusted weekly, never restrictive.",
    primary: { label: "Get Your Personalized Wellness Plan", href: "#get-your-plan" } as Cta,
    secondary: { label: "See how it works", href: "#how-it-works" } as Cta,
    image: { src: "/images/nutrition-hero.jpg", alt: "Fresh seasonal vegetables, grains and spices arranged on a kitchen table" } as ImageRef,
    proof: [
      { value: "650+", label: "plans created" },
      { value: "92%", label: "still on track at 3 months" },
    ],
    floatingNote: { title: "This week's focus", text: "Protein at breakfast + a 10-minute walk after dinner" },
  },

  tracks: {
    eyebrow: "Two ways we can help",
    title: "Choose the support that *fits you.*",
    tabs: [
      {
        id: "individual",
        label: "Individual Nutrition Plans",
        intro: "One-to-one plans for your goals, your schedule and your kitchen — whether you want to lose, gain or simply feel better.",
        items: [
          { title: "Personalized Diet Plans", text: "A plan built from your food preferences, culture, routine and goals — nothing generic.", icon: "salad" },
          { title: "Weight Management", text: "Steady, sustainable progress through balanced meals and realistic daily habits.", icon: "scale" },
          { title: "Fat Loss Support", text: "Gentle calorie awareness, smart swaps and protein-forward meals that keep you full.", icon: "flame" },
          { title: "Healthy Weight Gain", text: "Nourishing, energy-dense meals to build strength and appetite without junk food.", icon: "sprout" },
          { title: "Lifestyle-Based Nutrition", text: "For shift workers, travellers and busy parents — nutrition that bends to your life.", icon: "sun" },
          { title: "Meal Planning", text: "Simple weekly menus and grocery lists so healthy eating becomes the easy choice.", icon: "calendar" },
          { title: "Healthy Recipe Guidance", text: "Lighter versions of the dishes you love, plus quick recipes for weeknights.", icon: "soup" },
          { title: "Protein & Balanced Nutrition", text: "Hit your protein needs from vegetarian or mixed diets, with balanced plates.", icon: "utensils" },
          { title: "Habit Building", text: "Small, trackable habits and weekly check-ins that make change last.", icon: "sparkles" },
        ] as { title: string; text: string; icon: IconName }[],
      },
      {
        id: "women",
        label: "Women's Wellness Nutrition",
        intro: "Supportive, cycle-aware nutrition for hormonal wellbeing — designed to work alongside the care you receive from your doctor.",
        items: [
          { title: "PCOS Wellness", text: "Balanced-blood-sugar meals, fibre and movement habits that support how you feel day to day.", icon: "flower" },
          { title: "PCOD Wellness", text: "Practical food routines, stress care and sleep habits that support cycle regularity.", icon: "heart" },
          { title: "Thyroid-supportive Nutrition", text: "Nutrient-rich meals and steady routines that support energy and wellbeing.", icon: "droplets" },
          { title: "Hormonal Wellness", text: "Whole-food eating, protein and healthy fats to support balance through each life stage.", icon: "moon" },
          { title: "Menstrual Wellness", text: "Eat with your cycle — comforting, iron-rich foods and gentle swaps for easier periods.", icon: "leaf" },
          { title: "Healthy Weight Management", text: "Kind, sustainable weight goals that never compromise your energy or your cycle.", icon: "scale" },
        ] as { title: string; text: string; icon: IconName }[],
      },
    ],
  },

  howItWorks: {
    eyebrow: "How it works",
    title: "Four calm steps to a plan that *lasts.*",
    steps: [
      { title: "Tell us about you", text: "Share your goals, routine, food preferences and any health considerations in a short form — about five minutes." },
      { title: "Free consultation", text: "A 20-minute video call with your nutrition coach to understand what's worked, what hasn't and what you need." },
      { title: "Receive your plan", text: "Within 3 days you'll get your personalized plan, meal ideas, a grocery list and two or three habits to start with." },
      { title: "Weekly check-ins", text: "We review progress every week, adjust your plan as life changes and celebrate the small wins along the way." },
    ],
  },

  samples: {
    eyebrow: "Sample plans",
    title: "A peek inside a *typical* week.",
    note: "Examples only — every plan is built around the person who'll eat it.",
    items: [
      {
        name: "Balanced Weight Plan",
        goal: "Steady weight loss",
        image: { src: "/images/plan-balance.jpg", alt: "A balanced lunch bowl with lentils, greens and grains" },
        meals: [
          { time: "Breakfast", text: "Vegetable besan chilla with mint yoghurt" },
          { time: "Lunch", text: "Brown rice, dal, sautéed greens and salad" },
          { time: "Snack", text: "Roasted chana and a seasonal fruit" },
          { time: "Dinner", text: "Grilled paneer or fish with vegetable soup" },
        ],
      },
      {
        name: "Women's Wellness Plan",
        goal: "Hormonal balance",
        image: { src: "/images/plan-women.jpg", alt: "Seeds, berries and yoghurt in a ceramic bowl" },
        meals: [
          { time: "Breakfast", text: "Overnight oats with flax, pumpkin seeds and berries" },
          { time: "Lunch", text: "Quinoa khichdi with cucumber raita" },
          { time: "Snack", text: "Spiced buttermilk and a handful of walnuts" },
          { time: "Dinner", text: "Millet roti, rajma and a large salad" },
        ],
      },
      {
        name: "Strength & Gain Plan",
        goal: "Healthy weight gain",
        image: { src: "/images/plan-energy.jpg", alt: "A hearty breakfast with eggs, toast and fruit" },
        meals: [
          { time: "Breakfast", text: "Peanut butter banana smoothie and eggs on toast" },
          { time: "Lunch", text: "Chicken or tofu pulao with curd and salad" },
          { time: "Snack", text: "Dates, almonds and a glass of milk" },
          { time: "Dinner", text: "Paneer tikka, roti and roasted vegetables" },
        ],
      },
    ],
  },

  form: {
    eyebrow: "Get your plan",
    title: "Let's build your *personalized* plan.",
    text: "Four short steps. We'll reply within one working day to book your free consultation.",
    steps: [
      {
        id: "goal",
        title: "Your goal",
        question: "What would you most like support with?",
        type: "choice",
        multiple: false,
        options: ["Weight management", "Fat loss", "Healthy weight gain", "PCOS / PCOD wellness", "Thyroid-supportive nutrition", "Hormonal & menstrual wellness", "More energy & better habits", "Something else"],
      },
      {
        id: "lifestyle",
        title: "Your lifestyle",
        question: "Tell us a little about your days",
        type: "lifestyle",
        activity: ["Mostly sitting", "Lightly active", "Active most days", "Very active"],
        schedule: ["Regular 9–5", "Shift work", "Travel often", "Home / caregiving", "Student"],
        sleep: ["Under 6 hours", "6–7 hours", "7–8 hours", "Over 8 hours"],
      },
      {
        id: "preferences",
        title: "Your food",
        question: "How do you like to eat?",
        type: "preferences",
        diet: ["Vegetarian", "Eggetarian", "Non-vegetarian", "Vegan", "Jain"],
        cuisines: ["North Indian", "South Indian", "Continental", "Asian", "Mediterranean", "Mixed"],
        notesLabel: "Anything we should know? (allergies, dislikes, health considerations)",
      },
      {
        id: "contact",
        title: "Your details",
        question: "Where should we send your plan?",
        type: "contact",
      },
    ] as PlanStep[],
    success: {
      title: "Thank you — your plan is on its way.",
      text: "Your coach will be in touch within one working day to book your free 20-minute consultation. Keep an eye on your inbox (and spam folder, just in case).",
      cta: { label: "Explore our yoga classes", href: "/yoga" } as Cta,
    },
    consent: "I agree to be contacted about my wellness plan. We never share your details.",
  },

  testimonials: {
    eyebrow: "Real results",
    title: "Gentle changes, *lasting* results.",
    items: [
      { quote: "I've tried every diet. This was the first plan that included my mother's cooking. Down 9 kg in five months, and I actually enjoy meals again.", name: "Sunita P.", detail: "Weight Management, 5 months" },
      { quote: "The PCOS guidance was so practical — small swaps, better breakfasts and walking after dinner. I feel more in control of my energy than I have in years.", name: "Riya M.", detail: "Women's Wellness Nutrition" },
      { quote: "As a nurse on night shifts I thought healthy eating was impossible. My coach built a plan around my rota. Game-changer.", name: "Fatima K.", detail: "Lifestyle-Based Nutrition" },
      { quote: "I needed to gain weight after an illness. The plan was nourishing, never forced, and I've regained my strength.", name: "Arjun T.", detail: "Healthy Weight Gain" },
    ] as Testimonial[],
  },

  faq: {
    title: "Nutrition questions, *answered.*",
    items: [
      { question: "Is this a diet?", answer: "No. We don't do crash diets or cut out food groups. Your plan is a flexible framework built around food you already enjoy, with small changes introduced gradually." },
      { question: "Can you help with PCOS, PCOD or thyroid concerns?", answer: "We offer supportive lifestyle and nutrition guidance that many women find helpful alongside their medical care. We don't diagnose or treat medical conditions, and we always recommend working with your doctor." },
      { question: "Will I need to buy special foods or supplements?", answer: "No. Plans use everyday ingredients from your local market. We never sell supplements." },
      { question: "How long until I see results?", answer: "Most people notice better energy and digestion within two to three weeks. Sustainable weight change is gradual — typically 0.25–0.75 kg a week." },
      { question: "I'm vegetarian. Can I still get enough protein?", answer: "Absolutely. We build protein from dals, legumes, paneer, tofu, dairy, nuts and seeds, and show you how to spread it across the day." },
      { question: "What does it cost?", answer: "Your first consultation is free. Monthly coaching with plan updates and weekly check-ins starts from $69 per month." },
    ] as Faq[],
  },

  cta: {
    eyebrow: "Start this week",
    title: "Small changes. *Steady* progress. *Real* support.",
    text: "Tell us your goals and we'll take it from there — your first consultation is free.",
    primary: { label: "Get Your Personalized Wellness Plan", href: "#get-your-plan" } as Cta,
    secondary: { label: "Pair it with yoga", href: "/yoga" } as Cta,
  },

  stickyCta: { label: "Get Your Wellness Plan", href: "#get-your-plan" } as Cta,
};
