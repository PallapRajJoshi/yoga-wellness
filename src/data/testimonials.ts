import type { Testimonial, TestimonialType } from "@/types";

// SAMPLE testimonials for layout only. Replace with real, permission-given reviews before launch.
// No health outcome claims: feelings, teachers, community and organisation only.
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "I was nervous about being the stiffest person in the room, but Priya made me feel welcome from the first minute. Everything was explained so clearly. I now look forward to class all week.",
    name: "Hannah R.",
    country: "United Kingdom",
    classType: "Gentle Yoga for Beginners",
    type: "Classes",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "With long days at work, the 6:30 morning class is the only time that is truly mine. The teaching is calm and thoughtful, and the times shown in my own time zone make it so easy.",
    name: "Arjun M.",
    country: "India",
    classType: "Online Hatha",
    type: "Online",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "The lodge, the food, the sunrise at Kunjapuri: everything was beautifully organised. Rohan and the team made a group of strangers feel like old friends by the end of the week.",
    name: "Katrin S.",
    country: "Germany",
    classType: "7-Day Himalayan Yoga Retreat",
    type: "Retreats",
    rating: 5,
  },
  {
    id: "t4",
    quote:
      "I have tried a lot of online studios and this is the one that stuck. The teachers remember your name, the evening classes with Sam fit my schedule, and the community is genuinely kind.",
    name: "Jessica L.",
    country: "USA",
    classType: "Online Membership",
    type: "Online",
    rating: 5,
  },
  {
    id: "t5",
    quote:
      "Priya's prenatal classes became my calm place every week. I felt looked after, and I made friends with other mothers-to-be in Gurugram.",
    name: "Sabina T.",
    country: "India",
    classType: "Prenatal Yoga",
    type: "Classes",
    rating: 5,
  },
  {
    id: "t6",
    quote:
      "Tenzin explains meditation so simply. I joined for one class and have now kept a short daily practice for months. The silent retreat in October was the gentlest ten days I can remember.",
    name: "Liam O.",
    country: "Australia",
    classType: "Meditation and Silent Retreat",
    type: "Retreats",
    rating: 5,
  },
  {
    id: "t7",
    quote:
      "I came alone and was a little worried, but the team thought of everything, from airport pickup to dietary needs. I left with friends from four countries and memories of that evening aarti on the Ganga.",
    name: "Emily W.",
    country: "Canada",
    classType: "7-Day Himalayan Yoga Retreat",
    type: "Retreats",
    rating: 5,
  },
  {
    id: "t8",
    quote:
      "Maya's evening Yin class is the softest landing after a busy day. Her voice, the long holds, the silence: I always log off feeling quiet and unhurried.",
    name: "Wei Ling C.",
    country: "Singapore",
    classType: "Online Yin",
    type: "Online",
    rating: 5,
  },
];

export const testimonialTypes: TestimonialType[] = ["Classes", "Online", "Retreats"];
export const getTestimonials = (ids: string[]) => testimonials.filter((t) => ids.includes(t.id));
