import type { Cta, IconName, ImageRef } from "./types";

export type Practice = {
  id: string;
  name: string;
  summary: string;
  icon: IconName;
  benefits: string[];
  duration: string;
  level: "Beginner" | "All levels" | "Intermediate";
  how: string;
};

export const mind = {
  seo: {
    title: "Meditation, Pranayama & Yoga Nidra",
    description:
      "Guided meditation, mantra and japa, chakra meditation, pranayama, yoga nidra, mindfulness, sound healing and stress management — calm for a busy mind.",
  },

  hero: {
    eyebrow: "Mind, meditation & inner wellness",
    title: "A quieter *mind* begins with a *single* breath.",
    text: "Follow the circle. Let your shoulders soften. Our meditation teachers guide you, gently and without judgement, back to a place of steadiness you already carry inside.",
    breatheIn: "Breathe in…",
    breatheOut: "Breathe out…",
    primary: { label: "Try the 1-minute breath", href: "#breathing-exercise" } as Cta,
    secondary: { label: "Explore practices", href: "#practices" } as Cta,
  },

  practices: {
    eyebrow: "Practices",
    title: "Nine paths to *stillness.*",
    description: "Tap any practice to see what it offers, how long it takes and who it suits.",
    benefitsLabel: "Benefits",
    durationLabel: "Duration",
    levelLabel: "Level",
    items: [
      { id: "chakra", name: "Chakra Meditation", icon: "sparkles", summary: "Move awareness gently through the body's seven energy centres.", benefits: ["Deepens body awareness", "Releases held tension", "Encourages emotional balance"], duration: "30 min", level: "All levels", how: "Guided visualisation, breath and colour imagery from root to crown." },
      { id: "mantra", name: "Mantra Meditation", icon: "mic", summary: "A repeated sound or phrase that gives a wandering mind somewhere to rest.", benefits: ["Steadies racing thoughts", "Improves focus", "Creates a soothing rhythm"], duration: "20 min", level: "Beginner", how: "Chanted aloud, then whispered, then held silently." },
      { id: "japa", name: "Japa", icon: "flower", summary: "Mantra repetition counted on a mala of 108 beads — a moving meditation.", benefits: ["Anchors attention through touch", "Builds a daily ritual", "Calms the nervous system"], duration: "15–25 min", level: "All levels", how: "Seated, mala in hand, one bead per repetition." },
      { id: "guided", name: "Guided Meditation", icon: "book", summary: "A teacher's voice leads you step by step — perfect if you're new.", benefits: ["Easy to begin", "Reduces anxiety", "Builds a steady habit"], duration: "10–30 min", level: "Beginner", how: "Lie or sit comfortably and follow spoken cues." },
      { id: "mindfulness", name: "Mindfulness", icon: "leaf", summary: "Noticing this moment — breath, body, sounds — with kindness instead of critique.", benefits: ["Less reactivity", "Greater self-compassion", "Clearer decisions"], duration: "15 min", level: "All levels", how: "Body scans, mindful walking and open awareness." },
      { id: "nidra", name: "Yoga Nidra", icon: "moon", summary: "'Yogic sleep' — deep, guided rest that leaves you refreshed.", benefits: ["Supports deeper sleep", "Restores energy", "Eases stress"], duration: "35 min", level: "Beginner", how: "Lying down, guided through body rotation, breath and imagery." },
      { id: "pranayama", name: "Pranayama", icon: "wind", summary: "Breath techniques that settle or energise — from alternate-nostril to humming bee breath.", benefits: ["Balances energy", "Calms the mind quickly", "Supports lung capacity"], duration: "20 min", level: "All levels", how: "Seated breathwork with clear counts and rests." },
      { id: "stress", name: "Stress Management", icon: "heart", summary: "Practical tools for overwhelm — breath, boundaries, rest and reflection.", benefits: ["Tools for busy days", "Better sleep hygiene", "Healthier boundaries"], duration: "6-week course", level: "All levels", how: "Weekly live sessions with short daily practices." },
      { id: "sound", name: "Sound Healing", icon: "music", summary: "Singing bowls, gongs and chimes wash over you as you rest.", benefits: ["Deep relaxation", "Quiets mental chatter", "A soothing sensory reset"], duration: "60 min", level: "All levels", how: "Lie back on a mat while the sound bath unfolds." },
    ] as Practice[],
  },

  ambient: {
    eyebrow: "Why it matters",
    quote: "You can't stop the waves, but you can learn to rest *between* them.",
    image: { src: "/images/mind-ambient.jpg", alt: "Mist over still water at dawn" } as ImageRef,
    points: [
      { value: "10 min", label: "a day is enough to begin" },
      { value: "8 weeks", label: "to build a lasting habit" },
      { value: "Any age", label: "no experience needed" },
    ],
  },

  breathing: {
    eyebrow: "1-minute breathing exercise",
    title: "Pause here. Breathe *with* us.",
    text: "Six slow cycles — four counts in, six counts out. A longer exhale gently signals your body that it's safe to relax.",
    phases: { idle: "Ready when you are", inhale: "Breathe in", exhale: "Breathe out", done: "Well done. Notice how you feel." },
    start: "Begin",
    pause: "Pause",
    resume: "Resume",
    restart: "Again",
    inhaleSeconds: 4,
    exhaleSeconds: 6,
    totalSeconds: 60,
    reducedNote: "Animations are reduced on your device — follow the words and the countdown.",
  },

  cta: {
    eyebrow: "Begin gently",
    title: "Your mind deserves *rest,* too.",
    text: "Join a live meditation circle or book a private session to build a practice that fits your days.",
    primary: { label: "Book a meditation session", href: "/contact?topic=meditation" } as Cta,
    secondary: { label: "See upcoming circles", href: "/experiences#events" } as Cta,
  },
};
