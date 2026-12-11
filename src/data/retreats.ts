import type { FAQ, Retreat } from "@/types";
import { unsplash } from "./site";

const notIncluded = [
  "International and domestic flights",
  "Nepal visa",
  "Travel insurance (required)",
  "Personal expenses",
];

/** The five retreat FAQ topics, with retreat-specific details. */
const retreatFaqs = (o: {
  experience: string;
  altitude: string;
  pack: string;
  food: string;
}): FAQ[] => [
  { question: "Do I need yoga experience?", answer: o.experience },
  { question: "What about altitude and fitness?", answer: o.altitude },
  { question: "What should I pack?", answer: o.pack },
  { question: "What is the food like, and can you cater for dietary needs?", answer: o.food },
  {
    question: "What is the cancellation and refund policy?",
    answer:
      "Your place is held with a 25% deposit, with the balance due 60 days before arrival. If you cancel more than 60 days before, we transfer your deposit to another retreat or refund it minus a 10% fee. Full details are on our cancellation policy page.",
  },
];

export const retreats: Retreat[] = [
  {
    slug: "7-day-himalayan-yoga-retreat-pokhara",
    title: "7-Day Himalayan Yoga Retreat",
    location: "Pokhara, Nepal",
    region: "Lakeside eco-lodge, Phewa Lake",
    startDate: "2027-03-12",
    endDate: "2027-03-18",
    nights: 6,
    fromPrice: 1190,
    depositPercent: 25,
    spacesLeft: 7,
    capacity: 16,
    summary:
      "A week of twice-daily yoga at a lakeside eco-lodge, with sunrise at Sarangkot, a boat ride on Phewa Lake and Ayurvedic vegetarian meals.",
    overview: [
      "Spend a week at a quiet eco-lodge on the hills above Phewa Lake, with Machhapuchhre and the Annapurna range filling the morning sky. Each day begins with breath and a steady Hatha or Vinyasa practice, and ends with Yin, Yoga Nidra or meditation as the light fades over the water.",
      "Between classes there is time to rest, read, swim or walk the terraced hills with Rohan. We watch the sun rise over the Himalayas from Sarangkot, glide across the lake by wooden boat and share an evening of Himalayan singing bowls with Tenzin.",
      "Meals are vegetarian, Ayurvedic in spirit and grown nearby. Classes are small, every posture has an easier option and complete beginners are very welcome.",
    ],
    highlights: [
      "Twice-daily yoga with Anjali and Rohan",
      "Sunrise over the Himalayas at Sarangkot",
      "A wooden boat ride on Phewa Lake",
      "Ayurvedic vegetarian meals, three times a day",
      "A Himalayan sound healing session",
    ],
    goodFor: [
      "Your first yoga retreat",
      "Solo travellers",
      "Anyone wanting a slow week in the mountains",
    ],
    image: {
      src: unsplash("1544027993-37dbfe43562a", 2000),
      alt: "Snowy Annapurna peaks rising above green hills near Pokhara",
    },
    gallery: [
      {
        src: unsplash("1540206395-68808572332f", 1000),
        alt: "A calm lake reflecting the surrounding mountains",
      },
      {
        src: unsplash("1562088287-bde35a1ea917", 1000),
        alt: "A woman practising yoga outdoors on a wooden deck surrounded by greenery",
      },
      {
        src: unsplash("1600618528240-fb9fc964b853", 1000),
        alt: "A person meditating in an open-air pavilion as the sun rises",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive and settle",
        description:
          "Pokhara airport pickup, welcome tea on the terrace, a gentle evening practice and a shared dinner.",
      },
      {
        day: 2,
        title: "Roots and breath",
        description: "Sunrise pranayama and Hatha, a free afternoon by the lake, evening Yin.",
      },
      {
        day: 3,
        title: "Into the hills",
        description:
          "Morning flow, then a slow guided walk to the World Peace Pagoda with a picnic lunch.",
      },
      {
        day: 4,
        title: "Sarangkot sunrise",
        description:
          "An early drive to watch the sun touch the Himalayas, practice on the hilltop and a lazy afternoon.",
      },
      {
        day: 5,
        title: "Sound and stillness",
        description:
          "Morning practice, an Ayurveda talk with Dr. Kavita and an evening sound healing session with Tenzin.",
      },
      {
        day: 6,
        title: "Lake day",
        description:
          "Morning Vinyasa, a wooden boat ride on Phewa Lake, Yoga Nidra and a closing circle.",
      },
      {
        day: 7,
        title: "Farewell",
        description: "A final sunrise practice, brunch together and transfers to Pokhara airport.",
      },
    ],
    included: [
      "6 nights at a lakeside eco-lodge",
      "Two yoga classes every day",
      "Daily guided meditation",
      "Three Ayurvedic vegetarian meals a day",
      "Sarangkot sunrise excursion",
      "Phewa Lake boat ride",
      "One sound healing session",
      "Pokhara airport transfers",
    ],
    notIncluded,
    rooms: [
      {
        name: "Shared twin room",
        description: "Two single beds and a garden view, shared with one other guest.",
        pricePerPerson: 1190,
      },
      {
        name: "Private room",
        description: "A queen bed and a small balcony with lake views.",
        pricePerPerson: 1490,
      },
    ],
    teacherSlugs: ["anjali-sharma", "rohan-thapa", "tenzin-lama"],
    travel: [
      "Fly into Kathmandu (KTM), then take a 25-minute domestic flight or a scenic 7-hour drive to Pokhara. We can help book either.",
      "Most visitors can get a visa on arrival. Please check the current rules for your passport.",
      "March days are warm and mornings cool. Bring layers and comfortable walking shoes.",
      "We are happy to help you plan extra days in Kathmandu or a short trek afterwards.",
    ],
    faqs: retreatFaqs({
      experience:
        "None at all. Classes are small and every posture has a simpler option. Many guests are on their very first retreat.",
      altitude:
        "Pokhara sits at about 800 m, so altitude is not a concern for most people. Walks are slow and optional; a basic level of fitness is enough.",
      pack: "Comfortable yoga clothes, warm layers for early mornings, walking shoes, a sun hat, sunscreen and a reusable water bottle. Mats and props are provided.",
      food: "Vegetarian Ayurvedic meals with plenty of vegan options. Tell us about allergies or dietary needs when you book and the kitchen will cater for you.",
    }),
    reviewIds: ["t3", "t7"],
  },
  {
    slug: "weekend-detox-breathwork-nagarkot",
    title: "Weekend Detox and Breathwork",
    location: "Nagarkot, Nepal",
    region: "Hilltop above the Kathmandu Valley",
    startDate: "2027-04-23",
    endDate: "2027-04-25",
    nights: 2,
    fromPrice: 390,
    depositPercent: 25,
    spacesLeft: 6,
    capacity: 12,
    summary:
      "A short weekend to reset and rest above the Kathmandu Valley: pranayama, Yin, mountain walks and simple sattvic meals.",
    overview: [
      "Two nights on a quiet hilltop at Nagarkot, where on a clear morning the Himalayas stretch across the whole horizon. This weekend is a reset rather than a programme: time to slow down, breathe well, sleep well and step away from screens.",
      "Anjali guides traditional pranayama each morning, followed by gentle movement. Afternoons bring a slow walk through pine forest and terraced villages, and evenings close with long, quiet Yin.",
      "Meals are simple and sattvic: fresh, light, vegetarian food cooked with local vegetables and gentle spices. It is a lovely introduction to retreat life if you only have a weekend.",
    ],
    highlights: [
      "Morning pranayama with Anjali",
      "Evening Yin to rest and unwind",
      "Guided walks through pine forest and villages",
      "Simple, fresh sattvic meals",
      "Himalayan views from the hilltop (weather permitting)",
    ],
    goodFor: ["A short reset from city life", "Breathwork beginners", "Anyone short on time"],
    image: {
      src: unsplash("1474418397713-7ede21d49118", 2000),
      alt: "A person in a warm jacket sitting on a hilltop watching the sun rise over the mountains",
    },
    gallery: [
      {
        src: unsplash("1506905925346-21bda4d32df4", 1000),
        alt: "Layered mountain ridges fading into soft blue light",
      },
      {
        src: unsplash("1510894347713-fc3ed6fdf539", 1000),
        alt: "A person sitting cross-legged with eyes closed, breathing slowly",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive and slow down",
        description:
          "Afternoon transfer from Kathmandu, welcome tea, a first breathing practice and evening Yin.",
      },
      {
        day: 2,
        title: "Breathe and walk",
        description:
          "Sunrise pranayama and gentle Hatha, a guided walk through pine forest, rest, and Yin with Yoga Nidra.",
      },
      {
        day: 3,
        title: "Carry it home",
        description:
          "A final morning practice, a short talk on keeping a home breath routine, brunch and transfer to Kathmandu.",
      },
    ],
    included: [
      "2 nights in a hilltop guesthouse",
      "Daily pranayama, Yin and meditation",
      "Guided mountain walk",
      "All sattvic vegetarian meals",
      "Return transfer from Kathmandu",
    ],
    notIncluded,
    rooms: [
      {
        name: "Shared twin room",
        description: "Two single beds, shared with one other guest.",
        pricePerPerson: 390,
      },
      {
        name: "Private room",
        description: "A cosy room for one with valley views.",
        pricePerPerson: 470,
      },
    ],
    teacherSlugs: ["anjali-sharma", "maya-gurung"],
    travel: [
      "Nagarkot is about 1.5 hours by road from Kathmandu. Our shared transfer leaves central Kathmandu on Friday afternoon.",
      "April days are mild but evenings can be cool at 2,100 m. Bring a warm layer.",
    ],
    faqs: retreatFaqs({
      experience:
        "No experience is needed. Breathwork is taught step by step, and you can always rest.",
      altitude:
        "Nagarkot is around 2,100 m. Most people feel fine, but walk slowly on arrival and drink plenty of water. Walks are gentle and optional.",
      pack: "Warm layers, comfortable clothes, walking shoes and a water bottle. Mats, cushions and blankets are provided.",
      food: "Simple sattvic vegetarian meals. We happily cater for vegan, gluten-free and other needs if you tell us when booking.",
    }),
    reviewIds: [],
  },
  {
    slug: "10-day-silent-meditation-yoga-annapurna",
    title: "10-Day Silent Meditation and Yoga",
    location: "Annapurna foothills, Nepal",
    region: "Mountain retreat centre above Pokhara",
    startDate: "2027-10-08",
    endDate: "2027-10-17",
    nights: 9,
    fromPrice: 1650,
    depositPercent: 25,
    spacesLeft: 5,
    capacity: 14,
    summary:
      "Ten days of noble silence, meditation, gentle Hatha, Yoga Nidra and guided nature walks in the Annapurna foothills.",
    overview: [
      "In the clear October air of the Annapurna foothills, this retreat offers something rare: ten days of quiet. After the first evening we keep noble silence, which means no talking, no phones and no need to be anyone at all.",
      "Each day follows a gentle rhythm of sitting meditation, slow Hatha, Yoga Nidra and guided walks through forest and farmland. Tenzin offers a short teaching each evening and is available for brief one-to-one check-ins throughout.",
      "Silence can sound daunting, but most guests find it unexpectedly gentle. You are never alone: the group practises together, and the mountains do much of the talking.",
    ],
    highlights: [
      "Ten days of noble silence",
      "Daily guided meditation with Tenzin",
      "Gentle Hatha and Yoga Nidra",
      "Guided walks in forest and farmland",
      "Clear autumn views of the Annapurna range",
    ],
    goodFor: [
      "Deepening a meditation practice",
      "Taking a real break from screens",
      "Those who have tried meditation and want more",
    ],
    image: {
      src: unsplash("1600618528240-fb9fc964b853", 2000),
      alt: "A person meditating in an open-air pavilion as the sun rises",
    },
    gallery: [
      {
        src: unsplash("1506126613408-eca07ce68773", 1000),
        alt: "A person meditating on a rock at sunset",
      },
      {
        src: unsplash("1441974231531-c6227db76b6e", 1000),
        alt: "Sunlight streaming through a quiet green forest",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival and welcome",
        description:
          "Transfer from Pokhara, settling in, an opening circle and the beginning of noble silence after dinner.",
      },
      {
        day: 2,
        title: "Arriving in silence",
        description:
          "Morning meditation, gentle Hatha, a first guided walk and evening Yoga Nidra.",
      },
      {
        day: 3,
        title: "Breath",
        description: "Meditation focused on the breath, slow Hatha and an evening teaching.",
      },
      {
        day: 4,
        title: "Body",
        description: "Body-scan meditation, a longer forest walk and Yoga Nidra.",
      },
      {
        day: 5,
        title: "Rest day",
        description:
          "Fewer formal sessions and more time to rest, read or sit quietly in the gardens.",
      },
      {
        day: 6,
        title: "Kindness",
        description:
          "Loving-kindness meditation, Hatha and an optional one-to-one check-in with Tenzin.",
      },
      {
        day: 7,
        title: "Sound",
        description: "Meditation with Himalayan singing bowls and a slow sunset walk.",
      },
      {
        day: 8,
        title: "Open awareness",
        description: "Longer sitting periods, Hatha and Yoga Nidra.",
      },
      {
        day: 9,
        title: "Breaking silence",
        description:
          "A final silent morning, then a gentle closing circle where we share our experience.",
      },
      {
        day: 10,
        title: "Farewell",
        description: "Morning practice, breakfast and transfer to Pokhara.",
      },
    ],
    included: [
      "9 nights in a mountain retreat centre",
      "Daily meditation, Hatha and Yoga Nidra",
      "Evening teachings and one-to-one check-ins",
      "Guided nature walks",
      "Three vegetarian meals a day",
      "Return transfer from Pokhara",
    ],
    notIncluded,
    rooms: [
      {
        name: "Shared twin room",
        description: "Two single beds in a simple, quiet room.",
        pricePerPerson: 1650,
      },
      {
        name: "Private room",
        description: "A peaceful room for one with mountain views.",
        pricePerPerson: 1990,
      },
    ],
    teacherSlugs: ["tenzin-lama", "maya-gurung"],
    travel: [
      "Meet us in Pokhara on the morning of day one for a 1.5-hour drive to the retreat centre.",
      "October brings clear skies and cool nights. Bring warm layers for early meditation.",
      "Phones are kept safely by the team during silence; an emergency number is shared with your family.",
    ],
    faqs: retreatFaqs({
      experience:
        "Some meditation experience helps, such as a few weeks of short daily practice, but it is not essential. Instructions are clear and support is always available.",
      altitude:
        "The centre sits at about 1,600 m. Walks are slow and suitable for anyone who can walk comfortably for an hour.",
      pack: "Warm, comfortable layers, a shawl for meditation, walking shoes, a torch and a notebook. Cushions and mats are provided.",
      food: "Simple, nourishing vegetarian meals eaten in silence. Please tell us about any allergies or dietary needs.",
    }),
    reviewIds: ["t6"],
  },
  {
    slug: "beginners-yoga-holiday-kathmandu-valley",
    title: "Beginner's Yoga Holiday in Kathmandu Valley",
    location: "Kathmandu Valley, Nepal",
    region: "Heritage guesthouse near Bhaktapur",
    startDate: "2027-11-15",
    endDate: "2027-11-19",
    nights: 4,
    fromPrice: 790,
    depositPercent: 25,
    spacesLeft: 10,
    capacity: 16,
    summary:
      "Five days of beginner classes, temple visits and a Nepali cooking class in the heart of the Kathmandu Valley.",
    overview: [
      "A yoga holiday made for beginners. Stay at a heritage guesthouse near the old town of Bhaktapur, practise gentle Hatha each morning and spend the afternoons exploring the temples, courtyards and markets of the Kathmandu Valley.",
      "Priya and Sita teach every class with clear explanations and lots of options, so you can learn the basics properly and take a simple routine home. There is time for rest, and nothing is compulsory.",
      "The week includes guided visits to Boudhanath and Bhaktapur Durbar Square and a hands-on Nepali cooking class, ending with a shared dal bhat feast.",
    ],
    highlights: [
      "Daily beginner Hatha and gentle yoga",
      "Guided visits to Boudhanath and Bhaktapur",
      "A Nepali cooking class and dal bhat feast",
      "A small, friendly group",
      "A simple home routine to take with you",
    ],
    goodFor: ["Complete beginners", "Culture lovers", "A first trip to Nepal"],
    image: {
      src: unsplash("1526712318848-5f38e2740d44", 2000),
      alt: "A quiet village on a green hillside in Nepal",
    },
    gallery: [
      {
        src: unsplash("1544367567-0f2fcb009e0b", 1000),
        alt: "A woman practising a gentle seated stretch on a mat",
      },
      {
        src: unsplash("1512621776951-a57141f2eefd", 1000),
        alt: "A colourful bowl of fresh vegetables, chickpeas and greens",
      },
    ],
    itinerary: [
      {
        day: 1,
        title: "Welcome to the valley",
        description: "Airport pickup, settling in, a gentle first class and welcome dinner.",
      },
      {
        day: 2,
        title: "Foundations",
        description:
          "Morning beginner Hatha, then a guided visit to the great stupa at Boudhanath.",
      },
      {
        day: 3,
        title: "Old Bhaktapur",
        description: "Gentle yoga, a walking tour of Bhaktapur Durbar Square and a free evening.",
      },
      {
        day: 4,
        title: "Cook and share",
        description: "Morning practice, a Nepali cooking class and a shared dal bhat feast.",
      },
      {
        day: 5,
        title: "Take it home",
        description: "A final class with a printed home routine, brunch and airport transfer.",
      },
    ],
    included: [
      "4 nights at a heritage guesthouse",
      "Daily beginner yoga classes",
      "Guided temple and heritage visits with entry fees",
      "Nepali cooking class",
      "Breakfast and dinner daily",
      "Kathmandu airport transfers",
    ],
    notIncluded,
    rooms: [
      {
        name: "Shared twin room",
        description: "Two single beds, shared with one other guest.",
        pricePerPerson: 790,
      },
      {
        name: "Private room",
        description: "A traditional room for one with a courtyard view.",
        pricePerPerson: 950,
      },
    ],
    teacherSlugs: ["priya-menon", "sita-rai"],
    travel: [
      "Fly into Kathmandu (KTM). The guesthouse is about 40 minutes away and the transfer is included.",
      "November is dry and sunny with cool evenings. Bring a light jacket.",
    ],
    faqs: retreatFaqs({
      experience:
        "This holiday is designed for complete beginners. Every class starts from the very basics.",
      altitude:
        "The Kathmandu Valley is at about 1,400 m, which most people find comfortable. Walking tours are gentle.",
      pack: "Comfortable clothes, a light jacket, walking shoes and modest clothing for temple visits (shoulders and knees covered).",
      food: "Breakfast and dinner are vegetarian Nepali and international dishes. We cater for dietary needs if you tell us when booking.",
    }),
    reviewIds: ["t1"],
  },
];

export const getRetreat = (slug: string) => retreats.find((r) => r.slug === slug);
