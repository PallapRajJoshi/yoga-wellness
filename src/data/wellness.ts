import type { WellnessService } from "@/types";
import { unsplash } from "./site";

/**
 * Wellness services. Language rule: "may help you feel", "supports relaxation".
 * Never "cures", "treats", "heals" or "detoxifies".
 */
export const wellnessServices: WellnessService[] = [
  {
    slug: "ayurveda-consultation",
    title: "Ayurveda Consultation",
    icon: "leaf",
    practitionerSlug: "kavita-joshi",
    duration: "60 min",
    price: 60,
    priceUnit: "per session",
    mode: "Online or in person",
    summary:
      "Daily routine, food and lifestyle guidance based on traditional Ayurvedic principles.",
    whatItIs:
      "Ayurveda is the traditional system of wellbeing from India and Nepal, built on the idea that daily rhythm matters. In this consultation Dr. Kavita Joshi talks with you about your routine, sleep, energy, digestion and the foods you enjoy, then explains the Ayurvedic ideas that may be helpful, such as the three doshas, in clear and friendly language. Together you agree on a few simple, realistic changes to your daily routine and meals. This is lifestyle guidance, offered alongside your usual medical care and never instead of it. You leave with a short written plan to keep.",
    steps: [
      {
        title: "A short form",
        text: "Before your session you fill in a simple questionnaire about your routine and goals.",
      },
      {
        title: "Conversation",
        text: "A relaxed 40-minute conversation about your day, food, sleep and energy.",
      },
      {
        title: "Your routine",
        text: "Kavita suggests a few small, practical changes based on Ayurvedic principles.",
      },
      {
        title: "Written plan",
        text: "Within two days you receive a one-page routine and simple recipe ideas by email.",
      },
    ],
    maySuitYouIf: [
      "You want a steadier daily routine",
      "You are curious about Ayurveda and want a practical starting point",
      "You would like simple, seasonal food ideas",
    ],
    faqs: [
      {
        question: "Is this a medical consultation?",
        answer:
          "No. It is lifestyle and food guidance based on Ayurvedic principles. Please keep working with your doctor for any medical concerns.",
      },
      {
        question: "Will I have to follow a strict diet?",
        answer:
          "Not at all. Suggestions are small and flexible, and built around food you already enjoy.",
      },
      {
        question: "Can I do this online?",
        answer: "Yes. Online sessions work very well. You receive a video link after booking.",
      },
    ],
    image: {
      src: unsplash("1515377905703-c4788e51af15", 1200),
      alt: "A hand holding a small glass dropper bottle of oil",
    },
  },
  {
    slug: "sound-healing-session",
    title: "Sound Healing Session",
    icon: "bell",
    practitionerSlug: "tenzin-lama",
    duration: "60 min",
    price: 45,
    priceUnit: "per session",
    mode: "In person, or group online",
    summary: "Himalayan singing bowls for deep relaxation.",
    whatItIs:
      "In a sound session you lie down comfortably, covered with a blanket, while Tenzin plays Himalayan singing bowls around you. The long, layered tones give the mind something soft to follow, and many people find it a deeply relaxing way to rest. The session begins with a few minutes of breathing to settle, continues with around forty minutes of sound and silence, and ends with a slow return and a cup of herbal tea. In person you feel the gentle vibration of the bowls; online group sessions are best enjoyed with headphones. No experience is needed.",
    steps: [
      {
        title: "Settle",
        text: "Lie down with cushions and a blanket and take a few slow breaths.",
      },
      { title: "Breath", text: "A short guided breathing practice to help you arrive." },
      { title: "Sound", text: "Around forty minutes of singing bowls, tones and silence." },
      { title: "Return", text: "A slow return, time to sit quietly and a cup of herbal tea." },
    ],
    maySuitYouIf: [
      "You find it hard to switch off",
      "You enjoy music and sound",
      "You want a restful practice with nothing to do",
    ],
    faqs: [
      {
        question: "Do I need to do anything?",
        answer: "No. You simply lie down and listen. It is fine if you fall asleep.",
      },
      {
        question: "Is it suitable during pregnancy?",
        answer:
          "Please check with your healthcare professional first and tell Tenzin before the session.",
      },
      {
        question: "How does the online version work?",
        answer:
          "Online sessions are in small groups. Use headphones and lie somewhere comfortable and quiet.",
      },
    ],
    image: {
      src: unsplash("1528319725582-ddc096101511", 1200),
      alt: "A hand resting in a mudra with a wooden mala bracelet",
    },
  },
  {
    slug: "nutrition-guidance",
    title: "Nutrition Guidance",
    icon: "salad",
    practitionerSlug: "kavita-joshi",
    duration: "45 min",
    price: 50,
    priceUnit: "per session",
    mode: "Online",
    summary: "Simple, plant-forward eating habits for energy and routine.",
    whatItIs:
      "A practical conversation about food. We look at what and when you eat now, what you enjoy and what gets in the way, then find a few simple, plant-forward habits that may help you feel more energised and steady through the day. Ideas draw on Ayurvedic thinking and everyday common sense: regular meal times, more vegetables and pulses, warm and simple meals, and mindful eating. This is not a diet plan or medical nutrition therapy. If you have a medical condition, please continue to follow the advice of your doctor or dietitian.",
    steps: [
      { title: "Food diary", text: "Keep a simple three-day note of what and when you eat." },
      {
        title: "Talk it through",
        text: "A friendly chat about your habits, preferences and routine.",
      },
      { title: "Small changes", text: "Agree two or three plant-forward habits to try first." },
      { title: "Recipes", text: "Receive simple recipes and a shopping list by email." },
    ],
    maySuitYouIf: [
      "You want more energy and routine around meals",
      "You would like to eat more plants without strict rules",
      "You enjoy simple home cooking",
    ],
    faqs: [
      {
        question: "Do I have to be vegetarian?",
        answer: "No. Suggestions are plant-forward, but they fit around how you like to eat.",
      },
      {
        question: "Is this suitable if I have a medical condition?",
        answer:
          "Please follow your doctor's or dietitian's advice first. This session offers general lifestyle guidance only.",
      },
      {
        question: "Will there be a follow-up?",
        answer: "You can book a 30-minute follow-up a few weeks later if you would like.",
      },
    ],
    image: {
      src: unsplash("1512621776951-a57141f2eefd", 1200),
      alt: "A colourful bowl of fresh vegetables, chickpeas and greens",
    },
  },
  {
    slug: "yoga-nidra-session",
    title: "Yoga Nidra Session",
    icon: "moon",
    practitionerSlug: "maya-gurung",
    duration: "45 min",
    price: 25,
    priceUnit: "per session",
    mode: "Online",
    summary: "A guided deep relaxation, lying down, from the comfort of home.",
    whatItIs:
      "Yoga Nidra is a guided relaxation practised lying down. In this one-to-one online session Maya guides you through a full practice, tailored to the time of day and how you are feeling. Before you begin, she helps you set a sankalpa, a short heartfelt intention. Then you simply listen as your attention moves gently through the body and the breath. Many people find it deeply restful and a lovely support for a calmer evening routine. You also receive a recording of a shorter practice to use at home.",
    steps: [
      {
        title: "Check in",
        text: "A few minutes to talk about how you are and what you would like from the session.",
      },
      { title: "Sankalpa", text: "Set a short, personal intention." },
      {
        title: "Guided practice",
        text: "A full Yoga Nidra, around thirty minutes, lying comfortably.",
      },
      { title: "Take it home", text: "A gentle return and a recorded practice for your evenings." },
    ],
    maySuitYouIf: [
      "You want a restful practice at the end of the day",
      "You are building a calmer bedtime routine",
      "You prefer lying down to sitting meditation",
    ],
    faqs: [
      {
        question: "What if I fall asleep?",
        answer:
          "That is completely fine. Many people drift off. Maya's voice will guide you back at the end.",
      },
      {
        question: "What do I need?",
        answer: "A quiet room, a mat or bed, a pillow, a blanket and a stable internet connection.",
      },
      { question: "Can I use the recording every night?", answer: "Yes, as often as you like." },
    ],
    image: {
      src: unsplash("1566501206188-5dd0cf160a0e", 1200),
      alt: "A woman meditating cross-legged in a bright room with soft white curtains",
    },
  },
  {
    slug: "breathwork-coaching",
    title: "Breathwork Coaching (1:1)",
    icon: "wind",
    practitionerSlug: "anjali-sharma",
    duration: "45 min",
    price: 55,
    priceUnit: "per session",
    mode: "Online",
    summary: "Personal guidance in traditional pranayama, shaped around your day.",
    whatItIs:
      "A one-to-one session with Anjali to learn traditional breathing practices at your own pace. Together you explore your natural breath, then learn two or three techniques, such as a longer out-breath, Ujjayi or Nadi Shodhana, chosen to suit your routine and what you would like more of, whether that is calm before work, focus at lunchtime or ease in the evening. Each practice is explained step by step and practised together, with time for questions. You leave with a short daily routine and an audio guide.",
    steps: [
      { title: "Your breath today", text: "Notice and explore your natural breathing pattern." },
      { title: "Learn", text: "Two or three traditional techniques, explained clearly." },
      {
        title: "Practise together",
        text: "Short rounds with gentle feedback and time for questions.",
      },
      { title: "Daily routine", text: "A simple plan and an audio guide to use at home." },
    ],
    maySuitYouIf: [
      "You would like simple tools for calmer days",
      "You want to prepare for meditation",
      "You prefer personal guidance to a group class",
    ],
    faqs: [
      {
        question: "Is breathwork safe for everyone?",
        answer:
          "Gentle pranayama suits most people, but please consult a healthcare professional first if you are pregnant or have a medical condition, and tell Anjali before you begin.",
      },
      {
        question: "How many sessions do I need?",
        answer:
          "One session gives you a routine to start. Many people book a follow-up after two to four weeks.",
      },
      { question: "Do I need yoga experience?", answer: "No experience is needed." },
    ],
    image: {
      src: unsplash("1554244933-d876deb6b2ff", 1200),
      alt: "A woman meditating with her hands together in front of her chest",
    },
  },
  {
    slug: "wellness-coaching",
    title: "Wellness Coaching",
    icon: "compass",
    practitionerSlug: "priya-menon",
    duration: "4-week programme",
    price: 220,
    priceUnit: "4-week programme",
    mode: "Online",
    summary:
      "Build a sustainable practice, a steadier sleep routine and simple stress-management habits.",
    whatItIs:
      "A four-week programme to help you turn good intentions into a routine you keep. Over four weekly video calls, Priya helps you design a short home yoga and breath practice, a calmer evening and sleep routine, and a few simple habits for busy or stressful days. Between sessions you have short practices to try and can message with questions. The focus is on small, realistic steps that fit your life, not perfection. By the end of the month you have a personal routine written down and the confidence to continue on your own.",
    steps: [
      {
        title: "Week 1: Goals",
        text: "Talk about your life, energy and what you would like to change.",
      },
      {
        title: "Week 2: Practice",
        text: "Design a short home yoga and breath practice that fits your day.",
      },
      { title: "Week 3: Rest", text: "Build a calmer evening and sleep routine." },
      { title: "Week 4: Keep going", text: "Review, adjust and write down your personal routine." },
    ],
    maySuitYouIf: [
      "You find it hard to keep a routine",
      "You want support and gentle accountability",
      "You would like a plan built around your real life",
    ],
    faqs: [
      {
        question: "How much time will it take each week?",
        answer: "One 45-minute call plus around 15 minutes of practice on most days.",
      },
      {
        question: "Is this therapy?",
        answer:
          "No. It is supportive lifestyle coaching. If you are struggling with your mental health, please speak to a healthcare professional.",
      },
      {
        question: "Can I pay in instalments?",
        answer: "Yes, you can pay in two parts. Just ask when you book.",
      },
    ],
    image: {
      src: unsplash("1602192509154-0b900ee1f851", 1200),
      alt: "A woman meditating on a grassy hillside with her hands together",
    },
  },
];

export const getWellnessService = (slug: string) => wellnessServices.find((s) => s.slug === slug);
export const featuredWellness = [
  "ayurveda-consultation",
  "sound-healing-session",
  "breathwork-coaching",
];
