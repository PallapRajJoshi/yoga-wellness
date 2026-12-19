import { jayantiPhotos } from "./jayanti";
import { nutritionPlates } from "./nutrition";
import { unsplash } from "./site";

/** Copy for inner pages. Edit text here without touching layout. */

export const classesPage = {
  meta: {
    title: "Yoga Classes Online & in Gurugram | Wellness with Jayanti",
    description:
      "Live Hatha, Vinyasa, Yin, prenatal, meditation and breathwork classes. Beginner friendly, online or in our Gurugram studio.",
  },
  eyebrow: "Classes and schedule",
  title: "Classes for every kind of day",
  intro:
    "Small, friendly classes, live online or in our Gurugram studio. Filter the week to find your time, style and pace.",
  stylesEyebrow: "Class styles",
  stylesTitle: "Find the style that suits you",
  cta: {
    title: "Not sure where to begin?",
    text: "Tell us a little about yourself and we will suggest a first class.",
    label: "Message us on WhatsApp",
  },
};

export const onlineStudioPage = {
  meta: {
    title: "Online Yoga Studio & Live Classes | Wellness with Jayanti",
    description:
      "Live and on-demand Himalayan yoga from anywhere. Beginner friendly classes, breathwork and meditation. Start a 7-day free trial.",
  },
  eyebrow: "Online Studio",
  title: "The Himalayas, in your living room",
  intro:
    "Live classes every day and a calm library of on-demand practice. Wherever you are, there is a space for you on the mat.",
  image: {
    src: unsplash("1593811167562-9cef47bfc4d7", 1600),
    alt: "A woman following an online yoga class on her laptop at home",
  },
  sample: {
    eyebrow: "Sample class",
    title: "Try a 10-minute morning flow",
    text: "A short, gentle taste of our online classes with Rohan. Roll out your mat and press play.",
    poster: {
      src: unsplash("1552196563-55cd4e45efb3", 1600),
      alt: "Teacher guiding a calm morning yoga flow in a bright room",
    },
    videoSrc: "/videos/sample-class.mp4",
  },
  steps: {
    eyebrow: "How it works",
    title: "Three simple steps",
    items: [
      {
        title: "Start your free week",
        text: "Create your account and enjoy seven days of everything, with no charge.",
      },
      {
        title: "Choose your classes",
        text: "Join live sessions or pick an on-demand class whenever suits you.",
      },
      {
        title: "Practise your way",
        text: "On your laptop, tablet or TV. Camera on or off. Pause any time.",
      },
    ],
  },
  highlights: {
    eyebrow: "Membership",
    title: "Everything in one calm place",
    items: [
      "Unlimited live classes in every style",
      "An on-demand library, from 10 to 75 minutes",
      "One live workshop every month",
      "Beginner foundations course",
      "10% off all retreats in India",
      "Cancel any time, no fees",
    ],
  },
  cta: {
    title: "Your first week is on us",
    text: "Seven days of live and on-demand classes. Cancel any time.",
    label: "Start 7-day free trial",
  },
};

export const retreatsPage = {
  meta: {
    title: "Yoga Retreats in India 2027 | Wellness with Jayanti",
    description:
      "Small-group yoga retreats in Rishikesh, Mukteshwar and Dharamshala, plus a beginner holiday in Jaipur. Beginner friendly, local teachers.",
  },
  eyebrow: "Retreats in India",
  title: "Slow days in the Himalayas",
  intro:
    "Small groups, local teachers, simple food and wide mountain views. Every retreat welcomes beginners.",
  image: {
    src: unsplash("1506905925346-21bda4d32df4", 2000),
    alt: "Layered mountain ridges fading into soft blue light",
  },
  cta: {
    title: "Not sure which retreat is right?",
    text: "Book a free 15-minute call and we will help you choose.",
    label: "Book a free call",
  },
};

export const aboutPage = {
  meta: {
    title: "About Jayanti | Wellness with Jayanti",
    description:
      "Meet Jayanti, a certified Yoga Wellness Instructor trained in yoga, meditation, face yoga and nutrition, teaching online and in India.",
  },
  eyebrow: "Jayanti's story",
  title: "Yoga, breath and food, taught with care",
  intro:
    "Wellness with Jayanti is one teacher's practice: yoga, meditation and everyday nutrition, shared step by step and always at your pace.",
  // REAL: the story below comes only from Jayanti's certificates (see data/jayanti.ts). It has no
  // personal anecdotes. Add her own words about why she teaches once she has shared them.
  story: [
    {
      title: "Where the training began",
      text: [
        "Jayanti began her formal yoga teacher training at The Yogaguru Institute in 2016 and completed it in 2017. The course covered the philosophy and science of yoga, asana, pranayama, bandhas, mudras, meditation, human anatomy and physiology, and teaching methodology. In 2017 she placed third in the Institute's Yoga Teacher Training Examination.",
        "In 2018 she conducted International Day of Yoga in Noida, organised by Surya Foundation and the International Naturopathy Organisation. Later that year The Yogaguru Institute gave her a Certificate of Appreciation for her contribution to organising its Yog Utsav event.",
      ],
      image: jayantiPhotos.lakeTwist,
    },
    {
      title: "Still learning",
      text: [
        "In 2024 and 2025 Jayanti added a 300-hour Diploma in Yoga Teacher Training (a Yoga Alliance USA programme) at Arogya Yogshala, certification as a Yoga Wellness Instructor under the Yoga Certification Board scheme of India's Ministry of AYUSH, and Face Yoga Teacher Training.",
        "In 2026 she completed a Diet & Nutrition certification course, with honors. Today her sessions bring yoga, meditation, breathwork and everyday food guidance together, always at the pace of the person in front of her.",
      ],
      image: nutritionPlates.plates[0].image,
    },
  ],
  founder: {
    eyebrow: "Your guide",
    title: "A note from Jayanti",
    teacherSlug: "jayanti",
  },
  philosophy: {
    eyebrow: "Our philosophy",
    title: "Simple, honest yoga",
    text: [
      "Yoga is not about perfect postures. It is breath, attention and kindness, practised every day. We keep classes small, language simple and options generous.",
      "We do not promise transformation. We offer a calm space, steady guidance and time. What you find there is yours.",
    ],
  },
  values: [
    {
      title: "Authenticity",
      text: "We teach what we practise, in plain words, without hype or promises we cannot keep.",
    },
    {
      title: "Gentleness",
      text: "Every body, every age, every level. Options are generous and rest is always welcome.",
    },
    {
      title: "Community",
      text: "A kind, welcoming community, online and in person, where every question is welcome.",
    },
    {
      title: "Respect for tradition",
      text: "Our teachings come from the Himalayan roots of yoga, shared with care, context and gratitude.",
    },
  ],
  // REAL: each line is dated by a certificate Jayanti supplied.
  timeline: [
    { year: "2016", text: "Begins yoga teacher training at The Yogaguru Institute." },
    {
      year: "2017",
      text: "Completes the course and places third in the teacher training examination.",
    },
    {
      year: "2018",
      text: "Conducts International Day of Yoga in Noida and helps organise Yog Utsav.",
    },
    { year: "2024", text: "Starts a 300-hour yoga teacher training diploma at Arogya Yogshala." },
    {
      year: "2025",
      text: "Certified as a Yoga Wellness Instructor and completes Face Yoga Teacher Training.",
    },
    { year: "2026", text: "Completes a Diet & Nutrition certification course, with honors." },
  ],
  cta: {
    title: "Meet us on a free call",
    text: "Fifteen minutes, no pressure. Ask us anything about classes or retreats.",
    label: "Book a free call",
  },
};

export const contactPage = {
  meta: {
    title: "Contact Us | Wellness with Jayanti",
    description:
      "Questions about classes, retreats or membership? Write to us, message on WhatsApp or visit our studio in Gurugram, India.",
  },
  eyebrow: "Contact",
  title: "We would love to hear from you",
  intro: "Ask us anything about classes, retreats or getting started. A real person will reply.",
  topics: [
    "Classes and schedule",
    "Online membership",
    "Retreats",
    "Private sessions",
    "Wellness services",
    "Diet and nutrition",
    "Wellness plans",
    "Workshops",
    "Teaching with us",
    "Something else",
  ],
  success: "Thank you. Your message is on its way, and we will reply soon.",
  mapLabel: "Please message us before visiting.",
};

export const freePlanPage = {
  meta: {
    title: "Free 7-Day Morning Yoga Plan | Wellness with Jayanti",
    description:
      "Seven gentle 15-minute morning practices with breath, movement and stillness. Free, beginner friendly, sent to your inbox.",
  },
  eyebrow: "Free 7-day plan",
  title: "Seven gentle mornings, free",
  intro:
    "Fifteen minutes a day. A little breath, a little movement and a quiet minute to begin. No experience needed.",
  days: [
    { day: "Day 1", title: "Arrive", text: "Breath awareness and a soft wake-up for the spine." },
    { day: "Day 2", title: "Ground", text: "Standing postures to feel steady on your feet." },
    { day: "Day 3", title: "Open", text: "Gentle hip and shoulder release for desk-tired bodies." },
    { day: "Day 4", title: "Breathe", text: "An introduction to the long out-breath." },
    { day: "Day 5", title: "Flow", text: "A slow, simple sequence linking breath and movement." },
    { day: "Day 6", title: "Rest", text: "Supported postures and a longer quiet rest." },
    { day: "Day 7", title: "Belong", text: "Bringing it together, plus how to keep going." },
  ],
  success: "Welcome. Your first morning is on its way to your inbox.",
};

export const testimonialsPage = {
  meta: {
    title: "Student Stories & Reviews | Wellness with Jayanti",
    description:
      "Read what students around the world say about our online yoga classes and Himalayan retreats in India.",
  },
  eyebrow: "Testimonials",
  title: "Stories from our students",
  intro:
    "Kind words from people who practise with us, online and in India. Shared with their permission.",
};

export const faqPage = {
  meta: {
    title: "Frequently Asked Questions | Wellness with Jayanti",
    description:
      "Answers about beginner yoga, online classes, retreats in India, payments and cancellations at Wellness with Jayanti.",
  },
  eyebrow: "FAQ",
  title: "Questions, gently answered",
  intro: "Cannot find what you are looking for? Message us and we will help.",
};

export const journalPage = {
  meta: {
    title: "Yoga Journal: Tips and Breath | Wellness with Jayanti",
    description:
      "Simple guides to beginner yoga, breathwork, meditation, home practice and Himalayan retreats in India.",
  },
  eyebrow: "Journal",
  title: "Notes from the mountains",
  intro: "Simple guides for your practice, written by our teachers.",
};

export const pricingPage = {
  meta: {
    title: "Yoga Class & Membership Prices | Wellness with Jayanti",
    description:
      "Simple, fair prices for drop-in classes, class packs, online membership and private sessions. Try the Online Studio free for 7 days.",
  },
  eyebrow: "Pricing",
  title: "Simple, fair prices",
  intro: "No hidden fees, no long contracts. Choose what suits your life right now.",
};

export const notFoundPage = {
  title: "This path leads into the clouds",
  text: "We could not find the page you were looking for. Take a breath, and let us guide you home.",
};

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export const legalPages: Record<
  "privacy" | "terms" | "cancellation",
  {
    title: string;
    metaTitle: string;
    description: string;
    updated: string;
    sections: LegalSection[];
  }
> = {
  privacy: {
    title: "Privacy policy",
    metaTitle: "Privacy Policy | Wellness with Jayanti",
    description: "How Wellness with Jayanti collects, uses and protects your personal information.",
    updated: "2026-12-01",
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          "Wellness with Jayanti is a yoga studio and retreat organiser based in Gurugram, India. This policy explains how we look after your personal information when you visit our website, join a class or book a retreat.",
        ],
      },
      {
        heading: "What we collect",
        paragraphs: [
          "We collect the information you give us: your name, email address, phone number, and any details you share when booking, such as dietary needs or health information relevant to your practice.",
          "We also collect basic, anonymous information about how people use our website, such as which pages are visited, to help us improve it.",
        ],
      },
      {
        heading: "How we use it",
        paragraphs: [
          "We use your information to manage bookings, send class links and retreat details, reply to your messages and, if you agree, send our newsletter. We never sell your information.",
        ],
      },
      {
        heading: "Health information",
        paragraphs: [
          "Any health information you share is used only to keep you safe in class or on retreat. It is seen only by your teachers and retreat team and is deleted when no longer needed.",
        ],
      },
      {
        heading: "Your choices",
        paragraphs: [
          "You can unsubscribe from emails at any time using the link in each message. You can ask to see, correct or delete your information by writing to us.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Questions about privacy? Write to us using the contact page and we will reply within one working day.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of use",
    metaTitle: "Terms of Use | Wellness with Jayanti",
    description:
      "The terms for using the Wellness with Jayanti website, classes, membership and retreats.",
    updated: "2026-12-01",
    sections: [
      {
        heading: "About these terms",
        paragraphs: [
          "By using our website, booking a class or joining a retreat, you agree to these terms. Please read them carefully, and ask us if anything is unclear.",
        ],
      },
      {
        heading: "Your health",
        paragraphs: [
          "Yoga, breathwork and meditation are physical and mental practices. Please consult a healthcare professional before starting if you are pregnant, injured or have a medical condition. Always practise within your own limits, and tell your teacher about any health concerns.",
          "Our classes are not a substitute for medical advice, diagnosis or treatment.",
        ],
      },
      {
        heading: "Bookings and payments",
        paragraphs: [
          "Prices are shown in Indian rupees (INR). Class bookings are confirmed when payment is received. Retreats are confirmed when your deposit is received, with the balance due 60 days before arrival.",
        ],
      },
      {
        heading: "Membership",
        paragraphs: [
          "Online memberships renew automatically each month or year until cancelled. You can cancel any time from your account and keep access until the end of your billing period.",
        ],
      },
      {
        heading: "Online content",
        paragraphs: [
          "Class videos and materials are for your personal use only. Please do not share login details or redistribute our content.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "We may update these terms from time to time. The latest version will always be on this page.",
        ],
      },
    ],
  },
  cancellation: {
    title: "Cancellation policy",
    metaTitle: "Cancellation Policy | Wellness with Jayanti",
    description:
      "How cancellations, transfers and refunds work for Wellness with Jayanti classes, memberships and retreats.",
    updated: "2026-12-01",
    sections: [
      {
        heading: "Classes",
        paragraphs: [
          "You can cancel a class booking up to 12 hours before it starts, and the class returns to your account. Late cancellations and missed classes cannot be refunded, but we understand that life happens, so please write to us.",
        ],
      },
      {
        heading: "Online membership",
        paragraphs: [
          "Cancel any time from your account, with no fees. Your access continues until the end of the current billing period. We do not offer partial refunds for unused time.",
        ],
      },
      {
        heading: "Retreat deposits",
        paragraphs: [
          "Your 25% deposit reserves your place. If you cancel more than 60 days before arrival, we will transfer your deposit to any retreat within the next 18 months, or refund it minus a small 10% processing fee.",
        ],
      },
      {
        heading: "Retreat balance",
        paragraphs: [
          "Cancellations 30 to 60 days before arrival receive a 50% refund of the balance paid. Within 30 days of arrival we are unable to refund, but you may transfer your place to a friend. This is why we ask all guests to have travel insurance.",
        ],
      },
      {
        heading: "If we cancel",
        paragraphs: [
          "If we ever need to cancel a class or retreat, you will receive a full refund or a free transfer, whichever you prefer.",
        ],
      },
    ],
  },
};

export const teachersPage = {
  meta: {
    title: "Our Yoga Teachers | Wellness with Jayanti",
    description:
      "Meet the Wellness with Jayanti teachers: Hatha, Vinyasa, Yin, prenatal, meditation, breathwork, Ayurveda and sound, online and in Gurugram.",
  },
  eyebrow: "Our teachers",
  title: "Meet the people who will guide you",
  intro:
    "Warm, experienced and rooted in the Himalayan tradition. Every one of our teachers loves beginners, and every one of them knows your name by the second class.",
  helper: {
    title: "Find the right teacher",
    text: "Tell us what you are looking for and we will highlight teachers who may suit you.",
    options: [
      { id: "beginner", label: "I'm a beginner" },
      { id: "relax", label: "I want to relax" },
      { id: "energy", label: "I want energy" },
    ],
  },
  teach: {
    title: "Teach with us",
    text: "Are you an experienced, caring teacher who would love to share Himalayan yoga online or in Gurugram? We would love to hear from you.",
    label: "Get in touch",
  },
};

export const wellnessPage = {
  meta: {
    title: "Wellness: Ayurveda, Sound & Breath | Wellness with Jayanti",
    description:
      "Ayurveda consultations, sound sessions, breathwork coaching, Yoga Nidra and wellness coaching, online or in Gurugram, India.",
  },
  eyebrow: "Wellness",
  title: "Wellness beyond the mat",
  intro:
    "Gentle, one-to-one and small-group sessions that support relaxation, routine and rest. Offered by experienced practitioners, online or in our Gurugram studio.",
  note: "Our wellness services offer lifestyle guidance and relaxation. They are not medical treatment and do not replace the care of your doctor.",
};

export const privateSessionsPage = {
  meta: {
    title: "Private Yoga Sessions Online | Wellness with Jayanti",
    description:
      "Private 1:1, couples and corporate yoga sessions shaped around you. Online from ₹2,400 or in person in Gurugram. Book a free call.",
  },
  eyebrow: "Private sessions",
  title: "Yoga shaped entirely around you",
  intro:
    "One teacher, your goals, your pace and your time zone. Private sessions are a lovely way to build confidence, return after a break or practise when group classes do not fit.",
  cta: {
    title: "Start with a free call",
    text: "Fifteen minutes to talk about your goals and find the right teacher. No pressure at all.",
    label: "Book a free call",
  },
};

export const workshopsPage = {
  meta: {
    title: "Yoga Workshops Online & in Gurugram | Wellness with Jayanti",
    description:
      "Upcoming 2 to 3 hour workshops: pranayama, Yin and Yoga Nidra, handstands, Ayurveda, sound baths and yoga for desk workers.",
  },
  eyebrow: "Workshops",
  title: "Go a little deeper",
  intro:
    "Two to three hours with one teacher and one theme. Small groups, plenty of questions and a practice to take home. Online, in Gurugram or both.",
};
