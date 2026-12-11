/** Build an Unsplash URL with sensible defaults. Swap any image by changing its photo id. */
export const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;

export const site = {
  name: "YogaWellness",
  tagline: "Breathe. Move. Belong.",
  description:
    "Authentic Himalayan yoga and holistic wellness for beginners and beyond, online from anywhere and on retreat in Nepal.",
  siteUrl: "https://www.yogawellness.example",
  locale: "en",
  // PLACEHOLDER: replace with your real WhatsApp number in international format, digits only.
  whatsappNumber: "9770000000000",
  whatsappMessage: "Namaste! I would love to know more about YogaWellness classes and retreats.",
  email: "hello@yogawellness.example",
  phoneDisplay: "+977 0000000000 (placeholder)",
  address: {
    street: "Lakeside Road, Ward 6",
    city: "Pokhara",
    region: "Gandaki Province",
    country: "Nepal",
    postalCode: "33700",
  },
  geo: { latitude: 28.2096, longitude: 83.9586 },
  responseTime: "We usually reply within one working day (Nepal time, GMT+5:45).",
  // Currency for every price on the site. Change here to switch.
  currency: { code: "USD", locale: "en-US" },
  social: {
    instagram: "https://www.instagram.com/yogawellness.example",
    youtube: "https://www.youtube.com/@yogawellness.example",
  },
  foundedYear: 2014,
  /** Home base is a sample; edit freely. Online classes run in Nepal time. */
  timeZone: "Asia/Kathmandu",
  timeZoneLabel: "Nepal time (UTC+5:45)",
  heroVideo: "/videos/hero-mountains.mp4",
  heroPoster: {
    src: unsplash("1544027993-37dbfe43562a", 2000),
    alt: "Snow-capped Himalayan peaks glowing above a misty valley at sunrise",
  },
  ogImage: "/images/og-image.svg",
  healthNote:
    "Please consult a healthcare professional before starting if you are pregnant, injured or have a medical condition.",
};

/** Stats now live in data/stats.ts. Re-exported here so older imports keep working. */
export { stats } from "./stats";

export const homeCopy = {
  hero: {
    eyebrow: "Himalayan yoga, online and in Nepal",
    title: "Find your calm, from the mountains to your mat",
    intro:
      "Gentle, honest yoga rooted in the Himalayas. Join a live class from home, or come and breathe the mountain air with us in Nepal.",
    primary: { label: "Book a class", href: "/classes" },
    secondary: { label: "Explore retreats", href: "/retreats" },
  },
  paths: {
    eyebrow: "Three ways to begin",
    title: "Start where you are",
    items: [
      {
        title: "Book a class",
        text: "Live classes every day, online or in our Pokhara studio. Small groups, kind teachers.",
        href: "/classes",
        cta: "See the schedule",
        image: {
          src: unsplash("1544367567-0f2fcb009e0b", 900),
          alt: "A woman practising a gentle seated stretch on a mat in soft daylight",
        },
      },
      {
        title: "Join a retreat",
        text: "A week of practice, simple food and quiet mornings with the Himalayas in view.",
        href: "/retreats",
        cta: "Explore retreats",
        image: {
          src: unsplash("1486911278844-a81c5267e227", 900),
          alt: "Himalayan mountain ridge under a clear blue sky",
        },
      },
      {
        title: "Start for free",
        text: "Our 7-day morning plan. Fifteen minutes a day, straight to your inbox.",
        href: "/free-7-day-plan",
        cta: "Get the free plan",
        image: {
          src: unsplash("1506126613408-eca07ce68773", 900),
          alt: "A person meditating on a rock at sunset with hands resting on their knees",
        },
      },
    ],
  },
  schedule: {
    eyebrow: "This week",
    title: "Find a class that fits your day",
    text: "Every class welcomes beginners. Times are shown in Nepal time.",
  },
  focus: {
    eyebrow: "Explore by focus",
    title: "What would feel good today?",
  },
  retreats: {
    eyebrow: "Upcoming retreats",
    title: "Practise with the mountains in view",
    text: "Small groups, local teachers and slow days. Every retreat is open to beginners.",
  },
  teachers: {
    eyebrow: "Meet our teachers",
    title: "Warm guides, deep roots",
    text: "Eight teachers from the Himalayas and beyond. Swipe, scroll or use the arrows to say hello.",
  },
  benefits: {
    eyebrow: "Why people practise with us",
    title: "Simple practice, real roots",
  },
  wellness: {
    eyebrow: "Wellness beyond the mat",
    title: "Care for the whole of you",
    text: "Ayurveda, sound and breath, offered gently by experienced practitioners. Online or in Pokhara.",
  },
  twoPaths: {
    eyebrow: "More than yoga",
    title: "Care for body and mind, on the mat and at the table",
    text: "YogaWellness brings together Himalayan yoga and simple, nourishing food, so the good work you do in class carries into every meal.",
    paths: [
      {
        eyebrow: "Yoga & Mindfulness",
        title: "Move, breathe, rest",
        text: "Explore live yoga sessions, meditation, flexibility, breathing exercises and stress management.",
        points: [
          "Live classes daily",
          "Meditation and breath",
          "Flexibility and mobility",
          "Stress management",
        ],
        cta: { label: "Explore yoga programs", href: "/classes" },
        image: {
          src: unsplash("1588286840104-8957b019727f", 1400),
          alt: "A student resting in a supported forward fold with props",
        },
      },
      {
        eyebrow: "Diet & Nutrition",
        title: "Eat well, feel steady",
        text: "Explore healthy meal plans, nutrition guidance, recipes and balanced eating habits.",
        points: [
          "Nutrition programs",
          "Personal plan finder",
          "Daily eating guide",
          "Healthy recipes",
        ],
        cta: { label: "Explore nutrition", href: "/nutrition" },
        image: {
          src: unsplash("1546069901-ba9599a7e63c", 1400),
          alt: "A colourful bowl of grains, tofu, egg and fresh vegetables",
        },
      },
    ],
    combined: {
      text: "Want both in one simple routine?",
      label: "See our combined Wellness Plans",
      href: "/wellness-plans",
    },
  },
  snap: [
    {
      id: "breathe",
      word: "Breathe",
      line: "Every class begins with the breath. Slow, steady and always within reach.",
      cta: { label: "Try Pranayama", href: "/classes/pranayama" },
      image: {
        src: unsplash("1510894347713-fc3ed6fdf539", 2000),
        alt: "A person sitting cross-legged with eyes closed, breathing slowly",
      },
    },
    {
      id: "move",
      word: "Move",
      line: "Hatha, Vinyasa and gentle flows that meet you exactly where you are.",
      cta: { label: "Explore class styles", href: "/classes#styles" },
      image: {
        src: unsplash("1599901860904-17e6ed7083a0", 2000),
        alt: "A woman moving through a flowing yoga sequence in natural light",
      },
    },
    {
      id: "rest",
      word: "Rest",
      line: "Yin, Yoga Nidra and sound to soften the edges of a busy day.",
      cta: { label: "Wellness beyond the mat", href: "/wellness" },
      image: {
        src: unsplash("1566501206188-5dd0cf160a0e", 2000),
        alt: "A woman meditating cross-legged in a bright room with soft white curtains",
      },
    },
    {
      id: "belong",
      word: "Belong",
      line: "A kind community online, and a home in the Himalayas when you are ready.",
      cta: { label: "Meet our teachers", href: "/teachers" },
      image: {
        src: unsplash("1545205597-3d9d02c29597", 2000),
        alt: "A group practising yoga together on a misty beach",
      },
    },
  ],
  reveal: {
    teaser: "Keep scrolling, and breathe out…",
    eyebrow: "Retreats in Nepal",
    title: "Where the mountains do the teaching",
    text: "Sunrise practice above Phewa Lake, slow walks through the foothills and evenings that end in stillness.",
    cta: { label: "Explore retreats", href: "/retreats" },
    image: {
      src: unsplash("1506905925346-21bda4d32df4", 2400),
      alt: "Layered mountain ridges fading into soft blue light",
    },
  },
  workshops: {
    eyebrow: "Coming up",
    title: "Workshops to go a little deeper",
  },
  testimonials: {
    eyebrow: "Kind words",
    title: "From our students",
  },
  freePlan: {
    eyebrow: "Free 7-day plan",
    title: "Seven gentle mornings",
    text: "A short morning practice for each day of the week. Breath, a little movement and a quiet minute to begin your day. Free, and yours to keep.",
    points: [
      "15 minutes a day, no experience needed",
      "Short videos and a printable guide",
      "Gentle breathwork for calm mornings",
    ],
  },
  journal: {
    eyebrow: "From the journal",
    title: "Notes for your practice",
  },
  cta: {
    title: "Your mat is waiting",
    text: "Come to one class. See how you feel. We will be here when you are ready.",
    primary: { label: "Book a class", href: "/classes" },
    secondary: { label: "Talk to us on WhatsApp", href: "whatsapp" },
  },
};
