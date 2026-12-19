import type { Post } from "@/types";
import { unsplash } from "../site";

export const retreatPosts: Post[] = [
  {
    slug: "what-a-himalayan-yoga-retreat-is-really-like",
    title: "What a Himalayan yoga retreat is really like",
    excerpt:
      "Sunrise practice, simple food, slow walks and a lot of quiet. An honest look at a week on retreat in the Indian Himalaya.",
    category: "Himalayan retreats",
    date: "2026-01-22",
    authorSlug: "rohan-thapa",
    tags: ["retreats", "india", "rishikesh"],
    image: {
      src: unsplash("1544027993-37dbfe43562a", 1400),
      alt: "Snow-capped Himalayan peaks glowing above a misty valley at sunrise",
    },
    healthNote: true,
    intro:
      "People often imagine a yoga retreat as either a luxury spa or a strict ashram. The truth, at least on our retreats, is somewhere gentler in between. I have led retreats around Rishikesh for years, and every group is different, but the rhythm is always the same: early mornings, simple food, slow afternoons and a lot of mountain air. Here is what a week really looks like.",
    sections: [
      {
        id: "the-daily-rhythm",
        heading: "The daily rhythm",
        paragraphs: [
          "The day begins around 6:30 with a cup of ginger tea on the terrace, as the first light touches the hills above the Ganga. Then comes breathwork and a morning practice of around ninety minutes, usually Hatha or a gentle Vinyasa.",
          "Breakfast is unhurried: porridge, seasonal fruit, yoghurt and warm parathas. After that the day opens up. Some guests read in a hammock, some sit by the river, some join a walk through the villages. Lunch is at one, and afternoons are free.",
          "Late in the afternoon we gather for a slower practice, perhaps Yin, Yoga Nidra or meditation, as the light fades over the water. Dinner is shared at long tables, and most people are in bed by ten.",
        ],
      },
      {
        id: "the-food",
        heading: "The food",
        paragraphs: [
          "Meals are vegetarian, fresh and mostly grown nearby. Expect dal, rice, rotis, seasonal vegetable sabzis, salads from the garden, homemade pickles and plenty of herbal tea. The cooking follows Ayurvedic ideas of warmth and simplicity, so it is light and easy to enjoy.",
          "We cater for vegan, gluten-free and other needs, as long as you let us know in advance. Many guests ask for recipes before they leave.",
        ],
      },
      {
        id: "the-people",
        heading: "The people",
        paragraphs: [
          "Our groups are small, usually twelve to sixteen people, and very mixed: complete beginners and experienced students, solo travellers and friends, people in their twenties and people in their seventies. More than half come alone.",
          "There is no pressure to be social. Some guests chat late into the evening, others prefer quiet time with a book. By the end of the week, though, most groups have become a little community, and many stay in touch for years.",
        ],
      },
      {
        id: "the-highlights",
        heading: "The highlights",
        paragraphs: [
          "Ask any guest about their favourite moment and they will probably mention sunrise at Kunjapuri. We leave before dawn, drive up the hill and watch the sun light up the snow peaks one at a time. Then we practise on the hilltop.",
          "Others remember the evening aarti on the Ganga, the sound healing evening with Tenzin, or simply the moment, around day four, when they realised they had stopped checking their phone.",
        ],
      },
      {
        id: "is-it-right-for-you",
        heading: "Is it right for you?",
        paragraphs: [
          "If you can walk for an hour and are curious about yoga, a retreat like this is very likely to suit you. Every class has easier options, and you are always free to skip a session and rest.",
          "If you have a medical condition, are pregnant or have a recent injury, please speak to a healthcare professional before booking, and tell us so we can prepare. And if you are unsure which retreat to choose, book a free call. We are always happy to talk it through.",
        ],
      },
    ],
    tryClassSlug: "hatha",
  },
  {
    slug: "best-time-of-year-for-a-yoga-retreat-in-india",
    title: "The best time of year for a yoga retreat in India",
    excerpt:
      "Clear mountain views, flowering rhododendrons or quiet green valleys? A season-by-season guide to retreats in the Indian Himalaya.",
    category: "Himalayan retreats",
    date: "2026-07-07",
    authorSlug: "sita-rai",
    tags: ["retreats", "india", "travel", "seasons"],
    image: {
      src: unsplash("1506905925346-21bda4d32df4", 1400),
      alt: "Layered mountain ridges fading into soft blue light",
    },
    intro:
      "The Indian Himalaya has distinct seasons, and each one offers something different for a yoga retreat. The best time for you depends on what you value most: crystal-clear views, mild temperatures, fewer visitors or lush green landscapes. After many seasons teaching in the hills, here is my honest guide.",
    sections: [
      {
        id: "autumn",
        heading: "Autumn (October to November)",
        paragraphs: [
          "Autumn is the most popular season, and for good reason. The monsoon has washed the air clean, skies are usually clear and the Himalayas look close enough to touch. Days are warm and sunny; mornings and evenings are cool.",
          "This is also festival season, with Dussehra and Diwali bringing lights, sweets and family gatherings. It is a beautiful time to visit, though popular retreats, trains and flights book up early. Our 10-day silent retreat in Dharamshala and our Jaipur holiday both run in autumn.",
        ],
      },
      {
        id: "spring",
        heading: "Spring (March to May)",
        paragraphs: [
          "Spring brings warm days and rhododendron forests in full bloom, turning the hillsides red and pink. Views are often excellent in March and early April, though a light haze can build towards May and the plains grow hot.",
          "Temperatures are pleasant for practice and walking, and it is a lovely time to be by the Ganga. Our 7-Day Himalayan Yoga Retreat in March and the Mukteshwar weekend in April make the most of this season.",
        ],
      },
      {
        id: "winter",
        heading: "Winter (December to February)",
        paragraphs: [
          "Winter is quiet, crisp and often very clear. In Rishikesh, days are mild and sunny, while nights and early mornings are cold. Higher places like Mukteshwar can be very cold, so bring warm layers.",
          "There are fewer visitors, so it can feel peaceful and unhurried. If you do not mind a cold sunrise practice wrapped in a shawl, winter can be a hidden gem.",
        ],
      },
      {
        id: "monsoon",
        heading: "Monsoon (June to September)",
        paragraphs: [
          "From July to September, rain usually falls in heavy afternoon or overnight showers. Mountain views are rare, and hill roads can be affected by landslides. On the other hand, the hills are deeply green, waterfalls run full and it is very quiet.",
          "We focus on online classes during these months and run few retreats. If you visit Gurugram in the monsoon, our studio classes continue as usual, and the sound of rain on the roof is wonderful for Yin and Yoga Nidra.",
        ],
      },
      {
        id: "our-suggestion",
        heading: "Our suggestion",
        paragraphs: [
          "For a first visit with the classic Himalayan views, choose March to April or October to November. For a quieter, more contemplative trip, consider December to February.",
          "Whenever you come, book flights and travel insurance early, leave a day spare in Delhi in case of delays, and pack layers. And if you are unsure, write to us: we will happily help you choose.",
        ],
      },
    ],
    tryClassSlug: "himalayan-morning-flow",
  },
  {
    slug: "what-to-pack-for-a-mountain-yoga-retreat",
    title: "What to pack for a mountain yoga retreat",
    excerpt:
      "From warm layers to a head torch, here is a simple, tried-and-tested packing list for a yoga retreat in the Himalayas.",
    category: "Himalayan retreats",
    date: "2026-09-15",
    authorSlug: "rohan-thapa",
    tags: ["retreats", "packing", "travel"],
    image: {
      src: unsplash("1474418397713-7ede21d49118", 1400),
      alt: "A person in a warm jacket sitting on a hilltop watching the sun rise over the mountains",
    },
    healthNote: true,
    intro:
      "After years of guiding treks and leading retreats, I have seen every kind of suitcase, from a single small backpack to three enormous bags. The truth is that you need less than you think, but the right things matter. Mountain weather can change quickly, mornings are cold and afternoons warm. Here is my simple, tested packing list.",
    sections: [
      {
        id: "for-practice",
        heading: "For practice",
        paragraphs: [
          "Three or four sets of comfortable yoga clothes are plenty; laundry is available at all our venues. Bring a warm layer for early morning practice, such as a fleece or wool jumper, and a pair of socks for meditation and savasana.",
          "Mats, blocks, bolsters and blankets are provided, so there is no need to carry your own. If you have a favourite travel mat or meditation shawl, of course bring it.",
        ],
      },
      {
        id: "for-the-mountains",
        heading: "For the mountains",
        paragraphs: [
          "Layers are everything. Pack a light down or synthetic jacket, a waterproof shell, a warm hat and light gloves for sunrise outings. In the middle of the day you may be in a T-shirt, so think in layers you can add and remove.",
          "Comfortable walking shoes with good grip are essential. Trail shoes are ideal; heavy boots are not needed. Sandals are useful around the lodge.",
          "Bring a sun hat, sunglasses and high-factor sunscreen. The sun is strong at altitude, even when the air is cool. A reusable water bottle is a must; we provide filtered water to refill it.",
        ],
      },
      {
        id: "useful-extras",
        heading: "Useful extras",
        paragraphs: [
          "A small head torch is surprisingly useful for early starts and occasional power cuts. Earplugs help light sleepers, and a small daypack is handy for walks and excursions.",
          "A notebook and pen are lovely for journaling, especially on the silent retreat. A book or two, a reusable shopping bag and a universal plug adapter (India uses types C, D and M) complete the list.",
          "Bring any personal medication you need, with copies of prescriptions, and a small first aid kit with plasters and rehydration salts. If you have a medical condition, please check with a healthcare professional before travelling.",
        ],
      },
      {
        id: "what-to-leave-at-home",
        heading: "What to leave at home",
        paragraphs: [
          "Leave expensive jewellery, too many outfits and, if you can, your work laptop. Wi-Fi in the mountains can be slow, and many guests find that being a little less connected is one of the best parts of the week.",
          "Finally, pack an open mind. Plans sometimes shift with the weather, a road or a festival. Those small surprises often become the best memories of the trip.",
        ],
      },
    ],
    tryClassSlug: "vinyasa",
  },
];
