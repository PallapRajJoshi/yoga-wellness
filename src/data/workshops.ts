import type { Workshop } from "@/types";
import { unsplash } from "./site";

/** Upcoming workshops. Times are India time. Sample dates and prices. */
export const workshops: Workshop[] = [
  {
    slug: "introduction-to-pranayama",
    title: "Introduction to Pranayama",
    date: "2027-01-16",
    time: "16:00",
    durationHours: 2,
    price: 1500,
    mode: "Online",
    teacherSlug: "jayanti",
    summary:
      "Learn Ujjayi, Nadi Shodhana and simple breath counting step by step, with a short home practice to keep.",
    image: {
      src: unsplash("1532798442725-41036acc7489", 900),
      alt: "Hands resting on the knees in a meditation mudra",
    },
  },
  {
    slug: "yin-and-yoga-nidra-for-deep-rest",
    title: "Yin and Yoga Nidra for Deep Rest",
    date: "2027-01-30",
    time: "17:30",
    durationHours: 2.5,
    price: 1500,
    mode: "Both",
    teacherSlug: "maya-gurung",
    summary:
      "Long, supported Yin holds followed by a full Yoga Nidra. An evening devoted entirely to rest.",
    image: {
      src: unsplash("1588286840104-8957b019727f", 900),
      alt: "A student resting in a supported forward fold with props",
    },
  },
  {
    slug: "handstand-foundations",
    title: "Handstand Foundations",
    date: "2027-02-13",
    time: "10:00",
    durationHours: 3,
    price: 1800,
    mode: "In person",
    teacherSlug: "rohan-thapa",
    summary:
      "Wrist care, shoulder strength and playful wall drills. Learn the building blocks safely, at your own pace.",
    image: {
      src: unsplash("1603988363607-e1e4a66962c6", 900),
      alt: "A yogi balancing in a strong inversion in a bright white archway",
    },
  },
  {
    slug: "ayurveda-for-daily-routine",
    title: "Ayurveda for Daily Routine",
    date: "2027-02-20",
    time: "15:00",
    durationHours: 2,
    price: 1300,
    mode: "Online",
    teacherSlug: "kavita-joshi",
    summary:
      "An introduction to dinacharya: simple Ayurvedic habits for waking, eating and resting at steady times.",
    image: {
      src: unsplash("1515377905703-c4788e51af15", 900),
      alt: "A hand holding a small glass dropper bottle of oil",
    },
  },
  {
    slug: "sound-bath-and-meditation",
    title: "Sound Bath and Meditation",
    date: "2027-03-06",
    time: "18:00",
    durationHours: 2,
    price: 1300,
    mode: "In person",
    teacherSlug: "tenzin-lama",
    summary:
      "Lie back and rest in the tones of Himalayan singing bowls, followed by a short guided meditation.",
    image: {
      src: unsplash("1528319725582-ddc096101511", 900),
      alt: "A hand resting in a mudra with a wooden mala bracelet",
    },
  },
  {
    slug: "yoga-for-desk-workers",
    title: "Yoga for Desk Workers",
    date: "2027-03-20",
    time: "12:30",
    durationHours: 2,
    price: 1000,
    mode: "Online",
    teacherSlug: "priya-menon",
    summary:
      "Simple movements you can do at your desk or on a chair, plus a short routine for the end of the working day.",
    image: {
      src: unsplash("1600880292203-757bb62b4baf", 900),
      alt: "Two colleagues sharing a cheerful high five across a desk",
    },
  },
];

export const upcomingWorkshops = (fromIso?: string) =>
  [...workshops]
    .filter((w) => !fromIso || w.date >= fromIso)
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
