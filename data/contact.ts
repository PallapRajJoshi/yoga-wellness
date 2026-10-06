import type { ImageRef } from "./types";

export const contact = {
  seo: {
    title: "Contact & Book a Free Session",
    description: "Get in touch to book a free trial class, a wellness consultation or a free senior introductory session. We reply within one working day.",
  },
  hero: {
    eyebrow: "Contact",
    title: "Let's *talk.*",
    text: "Questions about classes, plans or a parent's wellbeing? Send a note or call — a real person replies within one working day.",
    image: { src: "/images/contact-studio.jpg", alt: "The studio's welcoming entrance with plants and soft light" } as ImageRef,
  },
  form: {
    title: "Send us a message",
    topics: [
      { id: "trial", label: "Free trial class" },
      { id: "private", label: "1-to-1 yoga" },
      { id: "plan", label: "Nutrition / wellness plan" },
      { id: "meditation", label: "Meditation" },
      { id: "seniors", label: "Senior wellness" },
      { id: "event", label: "Event or retreat" },
      { id: "other", label: "Something else" },
    ],
    submit: "Send message",
    success: "Thank you — we'll reply within one working day.",
  },
  details: {
    title: "Visit or call",
    hoursTitle: "Studio hours",
  },
};
