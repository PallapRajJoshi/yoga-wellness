import type { FAQ, Retreat } from "@/types";
import { unsplash } from "./site";

const notIncluded = [
  "International and domestic flights",
  "Indian visa or e-Visa (international guests)",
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
    slug: "7-day-himalayan-yoga-retreat-rishikesh",
    title: "7-Day Himalayan Yoga Retreat",
    location: "Rishikesh, India",
    region: "Riverside eco-lodge above the Ganga",
    startDate: "2027-03-12",
    endDate: "2027-03-18",
    nights: 6,
    fromPrice: 52000,
    depositPercent: 25,
    spacesLeft: 7,
    capacity: 16,
    summary:
      "A week of twice-daily yoga at a riverside eco-lodge, with sunrise at Kunjapuri, the evening aarti on the Ganga and Ayurvedic vegetarian meals.",
    overview: [
      "Spend a week at a quiet eco-lodge in the foothills above the Ganga, where the river runs clear and green below and the Himalayas rise beyond. Each day begins with breath and a steady Hatha or Vinyasa practice, and ends with Yin, Yoga Nidra or meditation as the light fades over the water.",
      "Between classes there is time to rest, read or walk the forest trails with Rohan. We watch the sun rise over the Himalayas from the Kunjapuri hilltop, sit by the Ganga for the evening aarti and share an evening of Himalayan singing bowls with Tenzin.",
      "Meals are vegetarian, Ayurvedic in spirit and grown nearby. Classes are small, every posture has an easier option and complete beginners are very welcome.",
    ],
    highlights: [
      "Twice-daily yoga with Jayanti and Rohan",
      "Sunrise over the Himalayas at Kunjapuri",
      "The evening Ganga aarti at Triveni Ghat",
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
      alt: "Snow-capped Himalayan peaks glowing above a misty valley at sunrise",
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
          "Airport or station pickup, welcome tea on the terrace, a gentle evening practice and a shared dinner.",
      },
      {
        day: 2,
        title: "Roots and breath",
        description: "Sunrise pranayama and Hatha, a free afternoon by the river, evening Yin.",
      },
      {
        day: 3,
        title: "Into the hills",
        description:
          "Morning flow, then a slow guided walk through the forest to a waterfall, with a picnic lunch.",
      },
      {
        day: 4,
        title: "Kunjapuri sunrise",
        description:
          "An early drive up to the Kunjapuri hilltop to watch the sun touch the Himalayas, practice on the hilltop and a lazy afternoon.",
      },
      {
        day: 5,
        title: "Sound and stillness",
        description:
          "Morning practice, an Ayurveda talk with Dr. Kavita and an evening sound healing session with Tenzin.",
      },
      {
        day: 6,
        title: "Ganga day",
        description:
          "Morning Vinyasa, a quiet walk along the Ganga, Yoga Nidra, the evening aarti at Triveni Ghat and a closing circle.",
      },
      {
        day: 7,
        title: "Farewell",
        description:
          "A final sunrise practice, brunch together and transfers to Dehradun airport or Haridwar station.",
      },
    ],
    included: [
      "6 nights at a riverside eco-lodge",
      "Two yoga classes every day",
      "Daily guided meditation",
      "Three Ayurvedic vegetarian meals a day",
      "Kunjapuri sunrise excursion",
      "Evening Ganga aarti visit",
      "One sound healing session",
      "Dehradun airport and Haridwar station transfers",
    ],
    notIncluded,
    rooms: [
      {
        name: "Shared twin room",
        description: "Two single beds and a garden view, shared with one other guest.",
        pricePerPerson: 52000,
      },
      {
        name: "Private room",
        description: "A queen bed and a small balcony with river views.",
        pricePerPerson: 66000,
      },
    ],
    teacherSlugs: ["jayanti", "rohan-thapa", "tenzin-lama"],
    travel: [
      "Fly into Dehradun (DED), about 45 minutes from the lodge, or take a train to Haridwar. From Delhi it is roughly 5 to 6 hours by road. We can help arrange transfers.",
      "International guests need a valid visa or e-Visa for India. Please check the current rules for your passport.",
      "March days are warm and mornings cool. Bring layers and comfortable walking shoes.",
      "We are happy to help you plan extra days in Delhi before or after your retreat.",
    ],
    faqs: retreatFaqs({
      experience:
        "None at all. Classes are small and every posture has a simpler option. Many guests are on their very first retreat.",
      altitude:
        "Rishikesh sits at about 350 m, so altitude is not a concern for most people. Walks are slow and optional; a basic level of fitness is enough.",
      pack: "Comfortable yoga clothes, warm layers for early mornings, walking shoes, a sun hat, sunscreen and a reusable water bottle. Mats and props are provided.",
      food: "Vegetarian Ayurvedic meals with plenty of vegan options. Tell us about allergies or dietary needs when you book and the kitchen will cater for you.",
    }),
    reviewIds: ["t3", "t7"],
  },
  {
    slug: "weekend-reset-breathwork-mukteshwar",
    title: "Weekend Reset and Breathwork",
    location: "Mukteshwar, India",
    region: "Hilltop in the Kumaon Himalaya",
    startDate: "2027-04-23",
    endDate: "2027-04-25",
    nights: 2,
    fromPrice: 17000,
    depositPercent: 25,
    spacesLeft: 6,
    capacity: 12,
    summary:
      "A short weekend to reset and rest in the Kumaon hills: pranayama, Yin, mountain walks and simple sattvic meals.",
    overview: [
      "Two nights on a quiet hilltop at Mukteshwar, where on a clear morning the snow peaks of the Himalayas stretch across the whole horizon. This weekend is a reset rather than a programme: time to slow down, breathe well, sleep well and step away from screens.",
      "Jayanti guides traditional pranayama each morning, followed by gentle movement. Afternoons bring a slow walk through oak and pine forest and orchard villages, and evenings close with long, quiet Yin.",
      "Meals are simple and sattvic: fresh, light, vegetarian food cooked with local vegetables and gentle spices. It is a lovely introduction to retreat life if you only have a weekend.",
    ],
    highlights: [
      "Morning pranayama with Jayanti",
      "Evening Yin to rest and unwind",
      "Guided walks through oak and pine forest and villages",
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
          "Afternoon transfer from Kathgodam, welcome tea, a first breathing practice and evening Yin.",
      },
      {
        day: 2,
        title: "Breathe and walk",
        description:
          "Sunrise pranayama and gentle Hatha, a guided walk through the forest, rest, and Yin with Yoga Nidra.",
      },
      {
        day: 3,
        title: "Carry it home",
        description:
          "A final morning practice, a short talk on keeping a home breath routine, brunch and transfer to Kathgodam.",
      },
    ],
    included: [
      "2 nights in a hilltop guesthouse",
      "Daily pranayama, Yin and meditation",
      "Guided mountain walk",
      "All sattvic vegetarian meals",
      "Return transfer from Kathgodam",
    ],
    notIncluded,
    rooms: [
      {
        name: "Shared twin room",
        description: "Two single beds, shared with one other guest.",
        pricePerPerson: 17000,
      },
      {
        name: "Private room",
        description: "A cosy room for one with valley views.",
        pricePerPerson: 21000,
      },
    ],
    teacherSlugs: ["jayanti", "maya-gurung"],
    travel: [
      "Mukteshwar is about 2.5 hours by road from Kathgodam, the nearest railway station, which has trains from Delhi. Our shared transfer leaves Kathgodam on Friday afternoon.",
      "April days are mild but evenings can be cool at about 2,200 m. Bring a warm layer.",
    ],
    faqs: retreatFaqs({
      experience:
        "No experience is needed. Breathwork is taught step by step, and you can always rest.",
      altitude:
        "Mukteshwar is around 2,200 m. Most people feel fine, but walk slowly on arrival and drink plenty of water. Walks are gentle and optional.",
      pack: "Warm layers, comfortable clothes, walking shoes and a water bottle. Mats, cushions and blankets are provided.",
      food: "Simple sattvic vegetarian meals. We happily cater for vegan, gluten-free and other needs if you tell us when booking.",
    }),
    reviewIds: [],
  },
  {
    slug: "10-day-silent-meditation-yoga-dharamshala",
    title: "10-Day Silent Meditation and Yoga",
    location: "Dharamshala, India",
    region: "Mountain retreat centre in the Dhauladhar foothills",
    startDate: "2027-10-08",
    endDate: "2027-10-17",
    nights: 9,
    fromPrice: 72000,
    depositPercent: 25,
    spacesLeft: 5,
    capacity: 14,
    summary:
      "Ten days of noble silence, meditation, gentle Hatha, Yoga Nidra and guided nature walks in the Dhauladhar foothills.",
    overview: [
      "In the clear October air of the Dhauladhar foothills, this retreat offers something rare: ten days of quiet. After the first evening we keep noble silence, which means no talking, no phones and no need to be anyone at all.",
      "Each day follows a gentle rhythm of sitting meditation, slow Hatha, Yoga Nidra and guided walks through forest and farmland. Tenzin offers a short teaching each evening and is available for brief one-to-one check-ins throughout.",
      "Silence can sound daunting, but most guests find it unexpectedly gentle. You are never alone: the group practises together, and the mountains do much of the talking.",
    ],
    highlights: [
      "Ten days of noble silence",
      "Daily guided meditation with Tenzin",
      "Gentle Hatha and Yoga Nidra",
      "Guided walks in forest and farmland",
      "Clear autumn views of the Dhauladhar range",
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
          "Transfer from Dharamshala, settling in, an opening circle and the beginning of noble silence after dinner.",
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
        description: "Morning practice, breakfast and transfer to Dharamshala.",
      },
    ],
    included: [
      "9 nights in a mountain retreat centre",
      "Daily meditation, Hatha and Yoga Nidra",
      "Evening teachings and one-to-one check-ins",
      "Guided nature walks",
      "Three vegetarian meals a day",
      "Return transfer from Dharamshala",
    ],
    notIncluded,
    rooms: [
      {
        name: "Shared twin room",
        description: "Two single beds in a simple, quiet room.",
        pricePerPerson: 72000,
      },
      {
        name: "Private room",
        description: "A peaceful room for one with mountain views.",
        pricePerPerson: 88000,
      },
    ],
    teacherSlugs: ["tenzin-lama", "maya-gurung"],
    travel: [
      "Meet us in Dharamshala on the morning of day one for a short drive to the retreat centre. The nearest airport is Gaggal (Kangra), and the nearest main railway station is Pathankot.",
      "October brings clear skies and cool nights. Bring warm layers for early meditation.",
      "Phones are kept safely by the team during silence; an emergency number is shared with your family.",
    ],
    faqs: retreatFaqs({
      experience:
        "Some meditation experience helps, such as a few weeks of short daily practice, but it is not essential. Instructions are clear and support is always available.",
      altitude:
        "The centre sits at about 1,800 m. Walks are slow and suitable for anyone who can walk comfortably for an hour.",
      pack: "Warm, comfortable layers, a shawl for meditation, walking shoes, a torch and a notebook. Cushions and mats are provided.",
      food: "Simple, nourishing vegetarian meals eaten in silence. Please tell us about any allergies or dietary needs.",
    }),
    reviewIds: ["t6"],
  },
  {
    slug: "beginners-yoga-holiday-jaipur",
    title: "Beginner's Yoga Holiday in Jaipur",
    location: "Jaipur, India",
    region: "Heritage haveli guesthouse in the old city",
    startDate: "2027-11-15",
    endDate: "2027-11-19",
    nights: 4,
    fromPrice: 35000,
    depositPercent: 25,
    spacesLeft: 10,
    capacity: 16,
    summary:
      "Five days of beginner classes, fort and palace visits and a Rajasthani cooking class in the heart of Jaipur.",
    overview: [
      "A yoga holiday made for beginners. Stay at a heritage haveli guesthouse in the old city of Jaipur, practise gentle Hatha each morning and spend the afternoons exploring the forts, courtyards and bazaars of Rajasthan's Pink City.",
      "Priya and Sita teach every class with clear explanations and lots of options, so you can learn the basics properly and take a simple routine home. There is time for rest, and nothing is compulsory.",
      "The stay includes guided visits to Amer Fort and the City Palace and a hands-on Rajasthani cooking class, ending with a shared dal baati feast.",
    ],
    highlights: [
      "Daily beginner Hatha and gentle yoga",
      "Guided visits to Amer Fort and the City Palace",
      "A Rajasthani cooking class and dal baati feast",
      "A small, friendly group",
      "A simple home routine to take with you",
    ],
    goodFor: ["Complete beginners", "Culture lovers", "A first trip to India"],
    image: {
      src: unsplash("1544367567-0f2fcb009e0b", 2000),
      alt: "A woman practising a gentle seated stretch on a mat in soft daylight",
    },
    gallery: [
      {
        src: unsplash("1562088287-bde35a1ea917", 1000),
        alt: "A woman practising yoga outdoors on a wooden deck surrounded by greenery",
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
        description: "Morning beginner Hatha, then a guided visit to Amer Fort.",
      },
      {
        day: 3,
        title: "Old Jaipur",
        description:
          "Gentle yoga, a walking tour of the City Palace and the old bazaars, and a free evening.",
      },
      {
        day: 4,
        title: "Cook and share",
        description: "Morning practice, a Rajasthani cooking class and a shared dal baati feast.",
      },
      {
        day: 5,
        title: "Take it home",
        description: "A final class with a printed home routine, brunch and airport transfer.",
      },
    ],
    included: [
      "4 nights at a heritage haveli guesthouse",
      "Daily beginner yoga classes",
      "Guided fort and heritage visits with entry fees",
      "Rajasthani cooking class",
      "Breakfast and dinner daily",
      "Jaipur airport and station transfers",
    ],
    notIncluded,
    rooms: [
      {
        name: "Shared twin room",
        description: "Two single beds, shared with one other guest.",
        pricePerPerson: 35000,
      },
      {
        name: "Private room",
        description: "A traditional room for one with a courtyard view.",
        pricePerPerson: 42000,
      },
    ],
    teacherSlugs: ["priya-menon", "sita-rai"],
    travel: [
      "Fly into Jaipur (JAI), or take a train from Delhi, which takes about 4 to 5 hours. The guesthouse is about 30 minutes from the airport and the transfer is included.",
      "November is dry and sunny with cool evenings. Bring a light jacket.",
    ],
    faqs: retreatFaqs({
      experience:
        "This holiday is designed for complete beginners. Every class starts from the very basics.",
      altitude: "Jaipur is at about 430 m, so altitude is not a concern. Walking tours are gentle.",
      pack: "Comfortable clothes, a light jacket, walking shoes and modest clothing for temple and palace visits (shoulders and knees covered).",
      food: "Breakfast and dinner are vegetarian Rajasthani and international dishes. We cater for dietary needs if you tell us when booking.",
    }),
    reviewIds: ["t1"],
  },
];

export const getRetreat = (slug: string) => retreats.find((r) => r.slug === slug);
