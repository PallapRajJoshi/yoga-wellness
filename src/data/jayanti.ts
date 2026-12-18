import type { Profile } from "@/types";

/**
 * Jayanti's profile.
 *
 * IMPORTANT: Items marked `placeholder: true` are NOT real information. They show on
 * the site with a "to be updated" style until you replace the text and remove the flag.
 * Never add qualifications, certifications or experience that Jayanti does not hold.
 */
export const jayanti: Profile = {
  name: "Jayanti",
  role: "Yoga & Nutrition Wellness Guide",
  photo: {
    src: "/images/jayanti.jpg",
    alt: "Jayanti meditating cross-legged on a yoga mat beside a calm lake, eyes closed and smiling softly",
  },
  intro:
    "Namaste, I am Jayanti. I help people feel stronger, calmer and more at home in their bodies through gentle yoga, mindful breathing and simple, nourishing food.",
  // REAL: this story only restates what Jayanti's certificates say (see data/credentials.ts).
  // Add her own words about why she teaches once she has shared them.
  story: [
    {
      text: "I trained as a yoga teacher at The Yogaguru Institute in 2016 and 2017, studying yoga philosophy, asana, pranayama, meditation, anatomy and teaching methodology, and I finished third in the Institute's teacher training examination.",
    },
    {
      text: "I have kept learning since: a 300-hour teacher training diploma, face yoga and, most recently, a diet and nutrition certification course. Today I bring yoga, meditation and everyday food together, so that your practice and your plate support each other.",
    },
  ],
  // Short headline versions of the certificates, shown as chips. The full certificates are in
  // data/credentials.ts. Do not add titles a certificate does not give her (for example
  // "dietitian", "RYT 500" or "Yoga Alliance registered teacher").
  qualifications: [
    { text: "Yoga Wellness Instructor (Yoga Certification Board, Ministry of AYUSH scheme)" },
    { text: "300-hour Yoga Teacher Training Diploma" },
    { text: "Diet & Nutrition certification, with honors" },
    { text: "Face Yoga Teacher Training" },
    { text: "Yoga Teachers Training, 2016 to 2017" },
  ],
  experience: [
    { text: "Conducted International Day of Yoga 2018 in Noida" },
    { text: "Third in The Yogaguru Institute teacher training examination, 2017" },
    { text: "Recognised for helping organise Yog Utsav 2018" },
  ],
  philosophy:
    "Wellness is not a quick fix. It is built from small, kind choices repeated every day: how we move, how we breathe, what we eat and how we rest.",
  approach: [
    {
      title: "Yoga",
      text: "Gentle, steady practice adapted to your body, age and energy, from breathwork and meditation to flexibility and strength.",
    },
    {
      title: "Nutrition",
      text: "Realistic eating plans built around the food you already enjoy, your culture and your routine, never crash diets.",
    },
    {
      title: "Holistic wellness",
      text: "Sleep, stress, movement and food considered together, with care coordinated alongside your doctor where needed.",
    },
  ],
};

/**
 * More photographs of Jayanti, used in the Meet Jayanti photo stack and on the About page.
 * Alt text says only what is visible in the picture.
 */
export const jayantiPhotos = {
  lakeTwist: {
    src: "/images/jayanti-lake-twist.jpg",
    alt: "Jayanti in a seated spinal twist on a purple mat beside a calm lake, eyes closed, with green trees and pink flowers behind her",
  },
  meditation: {
    src: "/images/jayanti-meditation.jpg",
    alt: "Jayanti sitting cross-legged on a mat in meditation, eyes closed, with her hands resting on her knees",
  },
};

/** Short introduction band at the top of the About page. */
export const jayantiAboutBand = {
  eyebrow: "Meet your guide",
  title: "Hello, I am Jayanti",
  chips: ["Yoga & meditation", "Diet & nutrition", "Healthy ageing"],
  primary: { label: "Read my story", href: "/#meet-jayanti" },
  secondary: { label: "Book a free consultation", href: "/consultation" },
};

/** Home page copy for the eight-section layout. */
export const jayantiHome = {
  hero: {
    eyebrow: "Yoga · Nutrition · Holistic wellness",
    title: "Feel at home in your body again",
    intro:
      "Personal yoga and nutrition guidance with Jayanti, online or in person. Gentle, practical support for every age and every stage of life.",
    primary: { label: "Explore Wellness Programs", href: "/#programs" },
    secondary: { label: "Book Free Consultation", href: "/consultation" },
    badges: ["Yoga & meditation", "Diet & nutrition", "Healthy ageing"],
  },
  meet: { eyebrow: "Meet Jayanti", title: "Your guide on the mat and at the table" },
  services: {
    eyebrow: "Our wellness services",
    title: "Four ways we can support you",
    text: "Yoga and nutrition sit side by side in everything we offer, so the care you receive feels complete.",
  },
  ageing: {
    eyebrow: "Healthy ageing",
    title: "Stay active, sharp and independent for longer",
    text: "Gentle movement, brain-friendly habits and nourishing food help many people feel more confident as they grow older. Our healthy ageing support is paced for you, and families are welcome to join.",
    points: [
      {
        title: "Physical activity",
        text: "Chair yoga, balance and mobility work adapted to your comfort.",
      },
      { title: "Brain health", text: "Breathwork, meditation and simple mind-engaging routines." },
      {
        title: "Memory support",
        text: "Daily rhythms, sleep habits and social connection that support focus.",
      },
      {
        title: "Nutrition",
        text: "Easy, protein-rich and hydrating meals that suit changing appetites.",
      },
      {
        title: "Healthy lifestyle",
        text: "Small habits that make everyday life feel steadier and safer.",
      },
    ],
    cta: {
      label: "Book a healthy ageing consultation",
      href: "/consultation?service=healthy-ageing",
    },
    more: {
      label: "Healthy ageing program and assessment",
      href: "/health-programs/healthy-ageing",
    },
  },
  stories: {
    eyebrow: "Client transformations",
    title: "Real stories from real clients",
    text: "We only share stories, photos and videos with each client's written consent.",
    empty:
      "Our first client stories are being gathered with consent and will be shared here soon. Until then, we are happy to talk you through how we work in a free consultation.",
  },
  programs: {
    eyebrow: "Wellness programs",
    title: "Choose the pace that suits you",
    text: "Every program combines yoga and nutrition, and begins with a free consultation so we can shape it around you.",
    pricingNote: "Pricing is shared during your free consultation.",
  },
  consultation: {
    eyebrow: "Free wellness consultation",
    title: "Let's talk about how you would like to feel",
    text: "Book a free, no-pressure conversation with Jayanti. Share a little about your goals and we will reply on WhatsApp to arrange a time.",
    steps: [
      {
        title: "Tell us about you",
        text: "Share your goals and what you would like support with.",
      },
      {
        title: "We reply on WhatsApp",
        text: "We get back to you to arrange a time that suits you.",
      },
      {
        title: "Your free conversation",
        text: "A relaxed, no-pressure chat about how you would like to feel.",
      },
    ],
  },
  resources: {
    eyebrow: "Educational resources",
    title: "Learn, cook and grow with us",
    text: "Practical, easy-to-read guides on yoga, food and everyday wellbeing.",
  },
};
