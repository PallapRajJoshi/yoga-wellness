import type { PrivateSession, Step } from "@/types";

export const privateSessions: PrivateSession[] = [
  {
    id: "online-1-1",
    title: "1:1 Online",
    description: "A private class shaped entirely around you, from anywhere in the world.",
    price: 2400,
    unit: "per 60 min",
    extra: "5-pack ₹11,000",
    features: [
      "Any style, any level",
      "Times to suit your time zone",
      "Personal practice plan",
      "Follow-up notes by email",
    ],
    cta: "Book a free call",
    highlighted: true,
  },
  {
    id: "in-person-gurugram",
    title: "1:1 In person, Gurugram",
    description: "Practise privately in our Gurugram studio, with props and a cup of tea.",
    price: 2800,
    unit: "per 60 min",
    features: [
      "Our Gurugram studio or your hotel nearby",
      "All props provided",
      "Hands-on guidance if you wish",
      "Personal practice plan",
    ],
    cta: "Book a free call",
  },
  {
    id: "couples",
    title: "Couples or friends",
    description: "Share a private class with a partner, friend or family member.",
    price: 3600,
    unit: "per 60 min, for two",
    features: [
      "Online or in person",
      "Partner and solo postures",
      "Great for travel companions",
      "Personal practice plan",
    ],
    cta: "Book a free call",
  },
  {
    id: "corporate",
    title: "Corporate wellness",
    description: "Regular yoga, breathwork or meditation for your team, online or on site.",
    price: null,
    unit: "on request",
    features: [
      "Chair yoga for desk teams",
      "Breathwork and short meditations",
      "Weekly series or one-off sessions",
      "Any time zone",
    ],
    cta: "Ask for a quote",
  },
];

export const privateHowItWorks: Step[] = [
  { title: "Book a free call", text: "A relaxed 15-minute chat to get to know each other." },
  {
    title: "Set your goals",
    text: "Talk about your experience, routine, any injuries and what you would like from practice.",
  },
  {
    title: "Personalised plan",
    text: "Your teacher designs a plan and suggests the right number of sessions.",
  },
  {
    title: "Your sessions",
    text: "Practise at times that suit you, with notes after each session.",
  },
];

export const privateWhoItSuits = [
  {
    title: "Beginners wanting confidence",
    text: "Learn the basics properly before joining group classes.",
  },
  {
    title: "Returning after a break",
    text: "Ease back in gently, at your own pace and with personal attention.",
  },
  {
    title: "Needing schedule flexibility",
    text: "Practise at times that suit your work, family and time zone.",
  },
];
