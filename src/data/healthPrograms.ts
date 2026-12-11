import type { AssessmentField, AssessmentSection, HealthProgram } from "@/types";
import { unsplash } from "./site";

/**
 * Individual health programs, each with its own assessment form.
 *
 * Rules: never diagnose, never prescribe, never promise results. Programs for medical
 * conditions offer nutrition and lifestyle support ALONGSIDE the care of the client's
 * own doctor, and every recommendation is reviewed by a qualified professional.
 */

/** Upload rules, shared by the form and the API route. */
export const uploadRules = {
  accept: ["application/pdf", "image/jpeg", "image/png"],
  extensions: ".pdf,.jpg,.jpeg,.png",
  maxFiles: 3,
  /** Kept under 4 MB in total because serverless request bodies are limited (about 4.5 MB on Vercel). */
  maxTotalBytes: 4 * 1024 * 1024,
  label: "PDF, JPG or PNG. Up to 3 files, 4 MB in total.",
};

export const assessmentDisclaimer =
  "This assessment helps us prepare for your consultation. It is not a diagnosis, and we do not prescribe treatment or medication. Any recommendation related to a medical condition is reviewed by a qualified professional and is meant to work alongside the care of your own doctor.";

export const privacyNote =
  "Your health information is private. It is used only to prepare your consultation and is accessible only to Jayanti and authorised team members.";

/* ---------- reusable fields ---------- */

const age: AssessmentField = {
  name: "age",
  label: "Age",
  type: "number",
  required: true,
  min: 12,
  max: 100,
};
const height: AssessmentField = {
  name: "height",
  label: "Height",
  type: "number",
  unit: "cm",
  required: true,
  min: 100,
  max: 230,
};
const weight: AssessmentField = {
  name: "weight",
  label: "Current weight",
  type: "number",
  unit: "kg",
  required: true,
  min: 25,
  max: 250,
};
const activity: AssessmentField = {
  name: "activity",
  label: "Activity level",
  type: "select",
  required: true,
  options: [
    "Mostly sitting",
    "Lightly active (1 to 3 days a week)",
    "Active (3 to 5 days a week)",
    "Very active (most days)",
  ],
};
const foodPreference: AssessmentField = {
  name: "foodPreference",
  label: "Food preference",
  type: "select",
  required: true,
  options: ["Vegetarian", "Vegan", "Eggetarian", "Non-vegetarian", "Jain"],
};
const foodHabits: AssessmentField = {
  name: "foodHabits",
  label: "Food habits",
  type: "textarea",
  placeholder: "Meal times, typical breakfast, lunch and dinner, snacks, tea or coffee, eating out",
};
const conditions: AssessmentField = {
  name: "conditions",
  label: "Existing health conditions",
  type: "textarea",
  placeholder:
    "Any diagnosed conditions, surgeries or ongoing treatment. Write 'none' if not applicable.",
};
const medication: AssessmentField = {
  name: "medication",
  label: "Current medication and supplements",
  type: "textarea",
  placeholder:
    "Name and dose if you know it. We never change medication: that stays with your doctor.",
};
const allergies: AssessmentField = {
  name: "allergies",
  label: "Allergies or intolerances",
  type: "chips",
  options: ["None", "Gluten", "Dairy / lactose", "Nuts", "Eggs", "Soy", "Seafood"],
};
const reports = (label = "Medical reports (optional)"): AssessmentField => ({
  name: "reports",
  label,
  type: "file",
  hint: "Recent reports help us prepare. You can also bring them to your consultation.",
});

const basics = (extra: AssessmentField[] = []): AssessmentSection => ({
  title: "About you",
  fields: [age, height, weight, ...extra],
});

/* ---------- assessment templates ---------- */

const weightAssessment: AssessmentSection[] = [
  basics([
    {
      name: "targetWeight",
      label: "Target weight",
      type: "number",
      unit: "kg",
      required: true,
      min: 25,
      max: 250,
    },
  ]),
  {
    title: "Lifestyle and food",
    fields: [
      activity,
      foodPreference,
      {
        name: "eatingHabits",
        label: "Eating habits",
        type: "chips",
        options: [
          "Skip breakfast",
          "Late dinners",
          "Frequent snacking",
          "Eat out often",
          "Small appetite",
          "Emotional eating",
          "Irregular meal times",
        ],
      },
      foodHabits,
    ],
  },
  { title: "Health", fields: [conditions, medication] },
];

const generalAssessment: AssessmentSection[] = [
  basics(),
  { title: "Food and lifestyle", fields: [foodPreference, allergies, activity] },
  {
    title: "Goals and health",
    fields: [
      {
        name: "goals",
        label: "Your wellness goals",
        type: "textarea",
        required: true,
        placeholder: "What would you like to feel or change in the next few months?",
      },
      conditions,
    ],
  },
];

/* ---------- programs ---------- */

export const healthPrograms: HealthProgram[] = [
  {
    slug: "weight-loss",
    title: "Weight Loss",
    group: "Diet & Nutrition",
    summary:
      "A steady, realistic approach to weight with yoga, portion awareness and food you enjoy.",
    intro:
      "No crash diets and no banned foods. Together we build small, sustainable habits around meals, movement, sleep and stress, at a pace that feels right for you.",
    image: {
      src: unsplash("1543339308-43e59d6b73a6", 1600),
      alt: "A light, colourful salad served on a white plate",
    },
    focus: [
      "Your current routine and eating patterns",
      "Portion and plate balance",
      "Yoga and daily movement you can keep up",
      "Sleep, stress and emotional eating",
    ],
    medical: false,
    assessment: weightAssessment,
  },
  {
    slug: "weight-gain",
    title: "Weight Gain",
    group: "Diet & Nutrition",
    summary:
      "Comfortable, nutrient-dense eating and strength-building yoga for healthy weight gain.",
    intro:
      "For people who find it hard to eat enough or want to build strength. We focus on energy-rich meals, regular snacks and yoga that supports muscle and appetite.",
    image: {
      src: unsplash("1546069901-ba9599a7e63c", 1600),
      alt: "A hearty bowl of grains, tofu, egg and colourful vegetables",
    },
    focus: [
      "Appetite and meal frequency",
      "Energy and protein-rich food ideas",
      "Strength-building yoga",
      "Digestion and comfort",
    ],
    medical: false,
    assessment: weightAssessment,
  },
  {
    slug: "general-nutrition",
    title: "Personalised Diet Plan",
    group: "Diet & Nutrition",
    summary:
      "A personal eating plan for everyday wellbeing, built around your preferences and routine.",
    intro:
      "Whether you want more energy, better habits or simply a balanced plate, we start with how you live and eat today and shape a plan you can follow.",
    image: {
      src: unsplash("1606787366850-de6330128bfc", 1600),
      alt: "A wide spread of fruit, vegetables, nuts and grains seen from above",
    },
    focus: [
      "Balanced meals and meal planning",
      "Food preferences and allergies",
      "Hydration and daily rhythm",
      "Simple recipes",
    ],
    medical: false,
    assessment: generalAssessment,
  },
  {
    slug: "thyroid",
    title: "Thyroid Nutrition Support",
    group: "Specialized Wellness",
    summary:
      "Food, yoga and lifestyle support for people living with a thyroid condition, alongside your doctor's care.",
    intro:
      "If you have been diagnosed with a thyroid condition, everyday habits around food, energy, sleep and stress can feel harder. We help you build a supportive routine while your doctor manages your diagnosis and medication.",
    image: {
      src: unsplash("1512621776951-a57141f2eefd", 1600),
      alt: "A rainbow bowl of avocado, chickpeas, sweet potato and fresh vegetables",
    },
    focus: [
      "Regular, balanced meals and energy",
      "Timing food around medication as advised by your doctor",
      "Gentle yoga and breathwork for energy and stress",
      "Sleep and daily rhythm",
    ],
    medical: true,
    assessment: [
      basics(),
      {
        title: "Thyroid details",
        fields: [
          {
            name: "thyroidType",
            label: "Thyroid type (as diagnosed)",
            type: "select",
            required: true,
            options: [
              "Hypothyroidism",
              "Hyperthyroidism",
              "Hashimoto's",
              "Graves'",
              "Not sure",
              "Other",
            ],
          },
          {
            name: "symptoms",
            label: "Symptoms you notice",
            type: "chips",
            options: [
              "Tiredness",
              "Weight change",
              "Hair fall",
              "Feeling cold",
              "Feeling hot",
              "Low mood",
              "Poor sleep",
              "Constipation",
              "Dry skin",
            ],
          },
          medication,
        ],
      },
      {
        title: "Recent test results (if you have them)",
        fields: [
          { name: "tsh", label: "TSH", type: "text", placeholder: "e.g. 4.2 mIU/L" },
          { name: "t3", label: "T3", type: "text", placeholder: "Value and unit" },
          { name: "t4", label: "T4", type: "text", placeholder: "Value and unit" },
          reports(),
        ],
      },
    ],
  },
  {
    slug: "fatty-liver",
    title: "Fatty Liver Nutrition Support",
    group: "Specialized Wellness",
    summary:
      "Practical food and activity habits for people with a fatty liver diagnosis, alongside medical care.",
    intro:
      "Many people with a fatty liver diagnosis are advised to look at food, weight and activity. We help you turn that advice into simple daily habits, in coordination with your doctor.",
    image: {
      src: unsplash("1540189549336-e6e99c3679fe", 1600),
      alt: "A colourful salad with seeds and fresh vegetables on a dark plate",
    },
    focus: [
      "Meal patterns and portion balance",
      "Reducing ultra-processed and sugary foods",
      "Regular movement and yoga",
      "Following your doctor's advice day to day",
    ],
    medical: true,
    assessment: [
      basics(),
      {
        title: "Liver details",
        fields: [
          {
            name: "grade",
            label: "Fatty liver grade (if diagnosed)",
            type: "select",
            options: [
              "Grade 1",
              "Grade 2",
              "Grade 3",
              "Diagnosed, grade not known",
              "Not diagnosed / not sure",
            ],
          },
          {
            name: "lft",
            label: "Liver function test results",
            type: "textarea",
            placeholder: "Any values from your latest LFT report",
          },
          { name: "sgot", label: "SGOT / AST", type: "text", placeholder: "Value and unit" },
          { name: "sgpt", label: "SGPT / ALT", type: "text", placeholder: "Value and unit" },
          reports("Ultrasound or LFT report (optional)"),
        ],
      },
      { title: "Lifestyle", fields: [foodHabits, activity, medication] },
    ],
  },
  {
    slug: "diabetes-friendly",
    title: "Diabetes-Friendly Nutrition",
    group: "Specialized Wellness",
    summary:
      "Balanced, diabetes-friendly meal planning and gentle yoga, working with your doctor's guidance.",
    intro:
      "Living with diabetes or prediabetes means thinking about food every day. We help you plan balanced, enjoyable meals and active routines that fit the plan agreed with your doctor.",
    image: {
      src: unsplash("1547592180-85f173990554", 1600),
      alt: "A quinoa and vegetable bowl with herbs on a light table",
    },
    focus: [
      "Balanced plates and regular meal timing",
      "Fibre-rich whole foods",
      "Gentle daily movement and yoga",
      "Working within your doctor's plan",
    ],
    medical: true,
    assessment: [
      basics(),
      {
        title: "Diabetes details",
        fields: [
          {
            name: "diabetesType",
            label: "Diagnosis",
            type: "select",
            required: true,
            options: ["Type 1", "Type 2", "Prediabetes", "Gestational", "Not sure"],
          },
          {
            name: "hba1c",
            label: "Latest HbA1c (if known)",
            type: "text",
            placeholder: "e.g. 6.8%",
          },
          medication,
          reports(),
        ],
      },
      { title: "Food and lifestyle", fields: [foodPreference, foodHabits, activity] },
    ],
  },
  {
    slug: "pcos-pcod",
    title: "PCOS / PCOD Nutrition",
    group: "Specialized Wellness",
    summary:
      "Supportive food, movement and stress habits for people with PCOS or PCOD, alongside medical care.",
    intro:
      "PCOS and PCOD affect everyone differently. We look at meals, movement, sleep and stress together and build a routine that supports you, in coordination with your gynaecologist or doctor.",
    image: {
      src: unsplash("1511690743698-d9d85f2fbf38", 1600),
      alt: "A plate of leafy greens with avocado slices and pomegranate seeds",
    },
    focus: [
      "Balanced, regular meals",
      "Strength and calming yoga",
      "Sleep and stress routines",
      "Cycle-aware habits you can sustain",
    ],
    medical: true,
    assessment: [
      basics(),
      {
        title: "Your health",
        fields: [
          {
            name: "concerns",
            label: "What you would like support with",
            type: "chips",
            options: ["Irregular cycles", "Weight", "Skin", "Hair", "Energy", "Mood", "Sleep"],
          },
          medication,
          reports(),
        ],
      },
      { title: "Food and lifestyle", fields: [foodPreference, foodHabits, activity] },
    ],
  },
  {
    slug: "skin-hair",
    title: "Skin & Hair Nutrition",
    group: "Specialized Wellness",
    summary: "Nourishing food, hydration and lifestyle habits that support healthy skin and hair.",
    intro:
      "What we eat, drink and how we sleep can all play a part in how our skin and hair feel. We review your habits and build a nourishing routine, alongside any care from your dermatologist.",
    image: {
      src: unsplash("1610832958506-aa56368176cf", 1600),
      alt: "A colourful spread of citrus, papaya, kiwi, grapes and other fresh fruit",
    },
    focus: [
      "Protein, healthy fats and colourful produce",
      "Hydration habits",
      "Sleep and stress",
      "Simple routines you can keep",
    ],
    medical: false,
    assessment: [
      {
        title: "About you",
        fields: [
          age,
          {
            name: "concern",
            label: "Skin or hair concern",
            type: "chips",
            required: true,
            options: [
              "Acne",
              "Dryness",
              "Pigmentation",
              "Dullness",
              "Hair fall",
              "Thinning hair",
              "Dandruff",
              "Premature greying",
            ],
          },
          {
            name: "type",
            label: "Skin / hair type",
            type: "select",
            options: ["Dry", "Oily", "Combination", "Normal", "Sensitive", "Not sure"],
          },
        ],
      },
      {
        title: "Food and lifestyle",
        fields: [
          foodHabits,
          {
            name: "water",
            label: "Daily water intake",
            type: "select",
            required: true,
            options: [
              "Less than 4 glasses",
              "4 to 6 glasses",
              "6 to 8 glasses",
              "More than 8 glasses",
            ],
          },
          {
            name: "medicalInfo",
            label: "Relevant medical information",
            type: "textarea",
            placeholder: "Any skin or hair treatment, conditions or medication",
          },
          reports("Blood test (optional)"),
        ],
      },
    ],
  },
  {
    slug: "digestive-health",
    title: "Digestive Health",
    group: "Specialized Wellness",
    summary: "Gentle food, routine and yoga habits for more comfortable everyday digestion.",
    intro:
      "Bloating, irregularity or discomfort can affect your whole day. We look at meal timing, fibre, hydration, stress and movement, and refer you back to your doctor where symptoms need medical attention.",
    image: {
      src: unsplash("1548943487-a2e4e43b4853", 1600),
      alt: "A bowl of orange tomato soup garnished with herbs on a dark table",
    },
    focus: [
      "Meal timing and mindful eating",
      "Fibre and hydration",
      "Gentle yoga and breathing for relaxation",
      "Identifying patterns with a simple food diary",
    ],
    medical: true,
    assessment: [
      ...generalAssessment.slice(0, 2),
      {
        title: "Digestion",
        fields: [
          {
            name: "symptoms",
            label: "What you notice",
            type: "chips",
            options: [
              "Bloating",
              "Acidity",
              "Constipation",
              "Loose motions",
              "Gas",
              "Low appetite",
            ],
          },
          conditions,
          medication,
          reports(),
        ],
      },
    ],
  },
  {
    slug: "healthy-ageing",
    title: "Healthy Ageing Program",
    group: "Healthy Ageing",
    summary:
      "Gentle yoga, brain-friendly habits and nourishing food for older adults, paced for comfort and safety.",
    intro:
      "Designed for older adults and their families. We focus on mobility, balance, brain health, memory-supporting routines and easy, nourishing meals, always at a comfortable pace.",
    image: {
      src: unsplash("1559234938-b60fff04894d", 1600),
      alt: "An older couple walking arm in arm along a leafy garden path",
    },
    focus: [
      "Mobility, balance and flexibility",
      "Brain wellness and memory-supporting routines",
      "Protein, hydration and appetite",
      "Safety, confidence and social connection",
    ],
    medical: false,
    assessment: [
      basics(),
      {
        title: "Mobility and wellbeing",
        fields: [
          {
            name: "mobility",
            label: "Mobility",
            type: "select",
            required: true,
            options: [
              "Walk independently",
              "Use a stick or walker",
              "Use a wheelchair",
              "Prefer chair-based practice",
            ],
          },
          {
            name: "focusAreas",
            label: "Areas you would like support with",
            type: "chips",
            options: [
              "Balance",
              "Joint stiffness",
              "Memory",
              "Focus",
              "Sleep",
              "Appetite",
              "Low mood",
              "Loneliness",
            ],
          },
          foodPreference,
        ],
      },
      { title: "Health", fields: [conditions, medication, reports()] },
    ],
  },
];

export const getHealthProgram = (slug: string) => healthPrograms.find((p) => p.slug === slug);

/** Every field name in a program's assessment, for server-side allow-listing. */
export const assessmentFieldNames = (p: HealthProgram) =>
  p.assessment.flatMap((s) => s.fields).map((f) => f.name);
