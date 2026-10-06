import type { Cta, IconName, ImageRef } from "./types";

export type EventCategory =
  | "Yoga Retreats" | "Wellness Retreats" | "Workshops" | "Sound Healing Events"
  | "Meditation Circles" | "Women's Wellness Events" | "Corporate Wellness" | "Special Events";

export type WellnessEvent = {
  id: string;
  title: string;
  category: EventCategory;
  date: string; // ISO date (start)
  endDate?: string;
  time: string;
  location: string;
  price: string;
  spots: string;
  blurb: string;
};

export const experiences = {
  seo: {
    title: "Yoga Retreats, Workshops & Wellness Events",
    description:
      "Yoga and wellness retreats, sound healing, meditation circles, women's wellness events, workshops and corporate wellness programs. See upcoming dates and reserve your place.",
  },

  hero: {
    eyebrow: "Experiences & community",
    title: "Slow time, *shared* with good people.",
    text: "Weekend retreats in the hills, candlelit sound baths, hands-on workshops and monthly meditation circles — experiences that leave you rested, inspired and a little more connected.",
    image: { src: "/images/experiences-hero.jpg", alt: "Retreat guests practising yoga on a wooden deck at sunrise" } as ImageRef,
    primary: { label: "See upcoming events", href: "#events" } as Cta,
    secondary: { label: "Corporate wellness", href: "#corporate" } as Cta,
  },

  categories: {
    eyebrow: "Ways to gather",
    title: "Find your kind of *experience.*",
    items: [
      { name: "Yoga Retreats", text: "Two to five days of practice, nourishing food and nature.", icon: "mountain" },
      { name: "Wellness Retreats", text: "Rest, nutrition, breathwork and gentle movement combined.", icon: "tent" },
      { name: "Workshops", text: "Deep dives into inversions, pranayama, ayurvedic cooking and more.", icon: "book" },
      { name: "Sound Healing Events", text: "Singing bowls and gongs for deep, restorative rest.", icon: "music" },
      { name: "Meditation Circles", text: "Monthly gatherings to sit, breathe and share in community.", icon: "users" },
      { name: "Women's Wellness Events", text: "Circles and workshops on cycles, hormones and self-care.", icon: "flower" },
      { name: "Corporate Wellness", text: "On-site and online programs that help teams thrive.", icon: "building" },
      { name: "Special Events", text: "Full-moon flows, festival celebrations and charity classes.", icon: "star" },
    ] as { name: EventCategory; text: string; icon: IconName }[],
  },

  events: {
    eyebrow: "Upcoming events",
    title: "Save your *place.*",
    allLabel: "All",
    reserveLabel: "Reserve",
    empty: "No upcoming events in this category just now — join the newsletter and we'll let you know first.",
    note: "Dates and prices are examples — REPLACE with your real calendar.",
    items: [
      { id: "e1", title: "Full Moon Sound Bath", category: "Sound Healing Events", date: "2026-10-24", time: "7:00 – 8:30 pm", location: "Garden Studio", price: "$35", spots: "8 spots left", blurb: "Crystal bowls, gongs and candlelight under the full moon." },
      { id: "e2", title: "Monthly Meditation Circle", category: "Meditation Circles", date: "2026-11-02", time: "8:00 – 9:30 am", location: "Online + Studio", price: "Free", spots: "Open to all", blurb: "Sit, breathe and share in a warm, welcoming circle." },
      { id: "e3", title: "Hormone Harmony Workshop", category: "Women's Wellness Events", date: "2026-11-08", time: "10:00 am – 1:00 pm", location: "Garden Studio", price: "$55", spots: "12 spots left", blurb: "Cycle-aware yoga, nourishing food and open conversation." },
      { id: "e4", title: "Hills Yoga Retreat", category: "Yoga Retreats", date: "2026-11-20", endDate: "2026-11-23", time: "3 nights", location: "Mountain Eco Lodge", price: "From $490", spots: "5 rooms left", blurb: "Daily yoga, forest walks, sound healing and wholesome meals." },
      { id: "e5", title: "Pranayama Deep Dive", category: "Workshops", date: "2026-11-29", time: "9:00 am – 12:00 pm", location: "Online", price: "$40", spots: "20 spots left", blurb: "Learn six breath practices for energy, calm and sleep." },
      { id: "e6", title: "Winter Rest & Reset", category: "Wellness Retreats", date: "2026-12-12", endDate: "2026-12-14", time: "2 nights", location: "Lakeside Retreat House", price: "From $380", spots: "8 rooms left", blurb: "Yoga nidra, warming food and slow mornings by the lake." },
      { id: "e7", title: "Solstice Candlelight Flow", category: "Special Events", date: "2026-12-21", time: "6:30 – 8:00 pm", location: "Garden Studio", price: "$25", spots: "15 spots left", blurb: "A slow, candlelit practice to welcome the returning light." },
      { id: "e8", title: "Team Calm Lunchtime Series", category: "Corporate Wellness", date: "2027-01-07", time: "Thursdays, 12:30 pm", location: "Your office or online", price: "Enquire", spots: "Bookings open", blurb: "Six weeks of desk-friendly yoga and breathwork for teams." },
    ] as WellnessEvent[],
  },

  gallery: {
    eyebrow: "Moments",
    title: "From our *retreats & gatherings.*",
    items: [
      { src: "/images/gallery-1.jpg", alt: "Guests in a seated meditation circle", w: 900, h: 1200 },
      { src: "/images/gallery-2.jpg", alt: "Breakfast table at a yoga retreat", w: 900, h: 650 },
      { src: "/images/gallery-3.jpg", alt: "Singing bowls arranged for a sound bath", w: 900, h: 1100 },
      { src: "/images/gallery-4.jpg", alt: "Forest walk during a weekend retreat", w: 900, h: 700 },
      { src: "/images/gallery-5.jpg", alt: "Teacher leading a sunrise flow on a deck", w: 900, h: 1250 },
      { src: "/images/gallery-6.jpg", alt: "Women's wellness workshop in the garden", w: 900, h: 650 },
      { src: "/images/gallery-7.jpg", alt: "Candles lit for a solstice class", w: 900, h: 1000 },
      { src: "/images/gallery-8.jpg", alt: "Team yoga session in a bright office", w: 900, h: 800 },
      { src: "/images/gallery-9.jpg", alt: "Group laughing together after class", w: 900, h: 1150 },
    ],
    close: "Close",
    prev: "Previous image",
    next: "Next image",
  },

  corporate: {
    eyebrow: "Corporate wellness",
    title: "Calmer teams do *better* work.",
    text: "Desk-friendly yoga, breathwork, nutrition talks and stress-management workshops — online, on-site or at a retreat. Programs for teams of 10 to 1,000.",
    points: ["Lunchtime yoga & breathwork series", "Stress & burnout prevention workshops", "Healthy-eating talks and team challenges", "Offsite wellness days & retreats"],
    teamSizes: ["10–25", "26–100", "101–500", "500+"],
    formats: ["Online", "On-site", "Retreat / offsite", "Not sure yet"],
    success: "Thank you — we'll be in touch within two working days with ideas and a proposal.",
    submit: "Send enquiry",
  },

  newsletter: {
    eyebrow: "Be the first to know",
    title: "New retreats fill *quickly.*",
    text: "Get early access to retreat dates, events and seasonal workshops — one gentle email a month.",
  },
};
