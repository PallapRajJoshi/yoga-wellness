import type { Cta, IconName, ImageRef, Testimonial } from "./types";

export const home = {
  seo: {
    title: "Yoga, Nutrition, Meditation & Senior Wellness",
    description:
      "Small yoga classes, personalized nutrition plans, meditation and specialist senior wellness — online and in person. Begin with a free wellness consultation.",
  },

  hero: {
    eyebrow: "Boutique yoga & wellness studio",
    title: "Come home to your *body,* your breath, your *calm.*",
    subtitle:
      "Gentle, expert-led yoga, personalized nutrition and quiet meditation — shaped around your life, your goals and every stage of it.",
    primary: { label: "Get Your Personalized Wellness Plan", href: "/nutrition#get-your-plan" } as Cta,
    secondary: { label: "Explore Classes", href: "/yoga#classes" } as Cta,
    image: { src: "/images/home-hero.jpg", alt: "Morning light falling across a calm yoga studio" } as ImageRef,
    trust: ["Certified teachers", "Classes of 12 or fewer", "Online & in person"],
    scrollLabel: "Scroll",
    lottie: "/lottie/lotus.json",
  },

  benefits: {
    label: "What a steady practice brings",
    items: ["Flexibility", "Calm Mind", "Better Sleep", "Healthy Weight", "Hormonal Balance", "Active Ageing", "Stress Relief", "Stronger Posture", "Steady Energy"],
  },

  pillars: {
    eyebrow: "Five pillars of wellbeing",
    title: "Everything your wellbeing needs, *under one roof.*",
    description:
      "Most people come for one thing and stay for the whole picture. Each pillar stands on its own — together they support the way you move, eat, rest and connect.",
    items: [
      {
        key: "yoga",
        title: "Yoga & Movement",
        text: "Hatha, vinyasa, power and gentle flows in small, attentive classes — online or one-to-one.",
        href: "/yoga",
        image: { src: "/images/pillar-yoga.jpg", alt: "Student in a supported seated stretch on a yoga mat" },
        icon: "flower" as IconName,
      },
      {
        key: "nutrition",
        title: "Nutrition & Weight Management",
        text: "Personalized plans for steady weight, energy and women's hormonal wellness — built around the food you love and the life you actually live.",
        href: "/nutrition",
        image: { src: "/images/pillar-nutrition.jpg", alt: "A colourful, balanced home-cooked meal on a linen table" },
        icon: "salad" as IconName,
        featured: true,
        cta: "Get your plan",
      },
      {
        key: "mind",
        title: "Mind, Meditation & Inner Wellness",
        text: "Pranayama, yoga nidra, mantra and mindfulness to quiet a busy mind and sleep more deeply.",
        href: "/mind",
        image: { src: "/images/pillar-mind.jpg", alt: "Person meditating beside a window at dusk" },
        icon: "brain" as IconName,
      },
      {
        key: "seniors",
        title: "Senior & Elderly Wellness",
        text: "Chair yoga, gentle mobility, memory and music sessions — designed with care for older adults and their families.",
        href: "/seniors",
        image: { src: "/images/pillar-seniors.jpg", alt: "Older adult smiling during a gentle chair yoga session" },
        icon: "handHeart" as IconName,
        badge: "Our Specialty",
      },
      {
        key: "experiences",
        title: "Experiences & Community",
        text: "Retreats, sound healing, workshops and meditation circles — slow time, shared with good people.",
        href: "/experiences",
        image: { src: "/images/pillar-experiences.jpg", alt: "Small group gathered for a sound healing circle" },
        icon: "users" as IconName,
      },
    ],
  },

  stats: {
    eyebrow: "Quietly growing since 2014",
    items: [
      { value: 2400, suffix: "+", label: "Students guided", decimals: 0 },
      { value: 12, suffix: "", label: "Years of teaching", decimals: 0 },
      { value: 650, suffix: "+", label: "Personalized plans", decimals: 0 },
      { value: 4.9, suffix: "/5", label: "Average rating", decimals: 1 },
    ],
  },

  about: {
    eyebrow: "Our story",
    title: "A studio built on *patience,* not pressure.",
    paragraphs: [
      "We started as a single Sunday class in a borrowed living room — six neighbours, one rug each, and a teacher who believed yoga should meet people where they are.",
      "Twelve years on, we still keep classes small and teachers close. Whether you're 25 and burnt out, 45 and rebuilding strength, or 80 and wanting to stay steady on your feet, you'll be seen, not sorted.",
    ],
    highlights: [
      { icon: "shield" as IconName, label: "Certified, senior-trained teachers" },
      { icon: "heart" as IconName, label: "Plans shaped around your culture & routine" },
      { icon: "users" as IconName, label: "Never more than 12 people per class" },
    ],
    cta: { label: "Meet the studio", href: "/about" } as Cta,
    image: { src: "/images/about-studio.jpg", alt: "Teacher gently adjusting a student's posture in a sunlit studio" } as ImageRef,
    quote: "Wellness isn't a finish line. It's how you come back to yourself, again and again.",
    quoteBy: "Founder, Yoga & Wellness",
  },

  testimonials: {
    eyebrow: "Kind words",
    title: "Stories from our *community.*",
    items: [
      {
        quote:
          "I came for back pain and stayed for the calm. Six months in, I sleep through the night and my mornings feel like mine again.",
        name: "Ananya R.",
        detail: "Hatha & Yoga Nidra, 6 months",
      },
      {
        quote:
          "The nutrition plan finally fit my family's food instead of fighting it. I've lost 7 kg slowly and kept it off — without giving up rice.",
        name: "Meera S.",
        detail: "Weight Management plan",
      },
      {
        quote:
          "My father is 82. The chair yoga sessions gave him confidence on the stairs again — and something to look forward to every Tuesday.",
        name: "Rahul K.",
        detail: "Son of a Senior Wellness member",
      },
      {
        quote:
          "The PCOS wellness guidance was gentle and practical. My energy is steadier, my cycles more regular, and I feel in charge of my habits again.",
        name: "Priya D.",
        detail: "Women's Wellness Nutrition",
      },
      {
        quote:
          "Online classes that actually feel personal. The teacher knows my name, my old knee injury, and exactly when to push.",
        name: "Daniel M.",
        detail: "Online Group Yoga",
      },
    ] as Testimonial[],
  },

  finalCta: {
    eyebrow: "Your first step",
    title: "Begin where *you* are. We'll walk the rest *with you.*",
    text: "A free 20-minute consultation to understand your goals, your routine and what would genuinely help — no pressure, no packages pushed.",
    primary: { label: "Get Your Personalized Wellness Plan", href: "/nutrition#get-your-plan" } as Cta,
    secondary: { label: "Book a free senior session", href: "/seniors#book" } as Cta,
  },
};
