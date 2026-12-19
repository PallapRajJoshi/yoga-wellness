import type { FAQ, FAQGroup } from "@/types";

export const faqGroups: FAQGroup[] = [
  {
    id: "beginners",
    title: "Beginners",
    items: [
      {
        question: "Do I need to be flexible?",
        answer:
          "Not at all. Flexibility is not needed to start; it is something that may slowly grow with practice. Every class offers simpler options, and props like blocks and cushions make postures comfortable.",
      },
      {
        question: "I have never done yoga. Where do I start?",
        answer:
          "Gentle Yoga for Beginners or Hatha Yoga are lovely first classes. They are slow, clear and friendly. Your first class is free, and our free 7-day morning plan is another gentle way to begin.",
      },
      {
        question: "What should I wear?",
        answer:
          "Comfortable clothes you can move and breathe in, such as leggings or soft trousers and a T-shirt. You practise barefoot. No special yoga clothes needed.",
      },
      {
        question: "Am I too old to start?",
        answer:
          "Our students range from their late teens to their late seventies. Classes such as Gentle Yoga for Beginners offer chair options and plenty of rest. If you have a medical condition, please check with a healthcare professional first.",
      },
      {
        question: "What if I can't do a pose?",
        answer:
          "That is completely normal. Your teacher will show an easier version or a different posture altogether, and you can always rest in child's pose or simply sit and breathe. Yoga is not a performance.",
      },
      {
        question: "How often should I practise?",
        answer:
          "Two or three short sessions a week is a wonderful start. Consistency matters more than length: even ten minutes most days can become a steady habit.",
      },
    ],
  },
  {
    id: "online",
    title: "Online classes",
    items: [
      {
        question: "What do I need at home?",
        answer:
          "A space about the size of a mat, a laptop, tablet or phone, and a stable internet connection. A mat, a cushion and a blanket are helpful. Books can stand in for blocks and a belt for a strap.",
      },
      {
        question: "Which time zone are classes in?",
        answer:
          "Our schedule is set in India time (UTC+5:30). On the Classes page, online class times are also shown in your own local time zone automatically.",
      },
      {
        question: "Can I join with my camera off?",
        answer:
          "Yes. Camera on helps your teacher offer guidance, but it is always your choice. Only the teacher can see your video.",
      },
      {
        question: "Are classes recorded?",
        answer:
          "Members can watch selected live classes again for 48 hours, and our on-demand library has over 200 classes. Recordings only show the teacher.",
      },
      {
        question: "What if my internet drops?",
        answer:
          "Simply rejoin with the same link. If you miss a large part of a booked class, write to us and we will add a class back to your account.",
      },
      {
        question: "Can I join from my phone?",
        answer:
          "Yes, though a laptop, tablet or TV makes it easier to see your teacher. Teachers give clear spoken cues so you do not need to watch the screen all the time.",
      },
    ],
  },
  {
    id: "retreats",
    title: "Retreats",
    items: [
      {
        question: "How fit do I need to be?",
        answer:
          "If you can walk comfortably for an hour, you will enjoy any of our retreats. Classes have options for every level and walks are slow and optional.",
      },
      {
        question: "Is the altitude a problem?",
        answer:
          "Our retreats are between about 350 m (Rishikesh) and 2,200 m (Mukteshwar). Most people feel fine. Take it easy on arrival and drink plenty of water. If you have a heart or lung condition, please consult a healthcare professional before booking.",
      },
      {
        question: "What is the food like?",
        answer:
          "Fresh, vegetarian and mostly local: dal, rice, rotis, seasonal vegetables, fruit, yoghurt and herbal teas. We happily cater for vegan, gluten-free and other dietary needs.",
      },
      {
        question: "Can I come alone?",
        answer:
          "Absolutely. More than half of our guests travel solo. Shared twin rooms are a lovely way to meet people, and private rooms are available too.",
      },
      {
        question: "Is there Wi-Fi on retreat?",
        answer:
          "Most venues have Wi-Fi in shared areas, though it can be slow in the mountains. On the silent retreat, phones are kept safely by the team, with an emergency number shared with your family.",
      },
      {
        question: "How do I get there from Delhi?",
        answer:
          "Rishikesh is about 5 to 6 hours by road from Delhi, or you can fly to Dehradun and drive for about 45 minutes. Mukteshwar is reached from Kathgodam station, Dharamshala from Gaggal airport or Pathankot station, and Jaipur has its own airport and trains from Delhi. We help arrange transfers for every retreat.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    items: [
      {
        question: "Which payment methods do you accept?",
        answer: "UPI, major cards and PayPal online, and cash, UPI or card at our Gurugram studio.",
      },
      {
        question: "Are prices in rupees?",
        answer:
          "Yes, all prices are shown in Indian rupees (INR). If you pay from another country, your bank converts the amount.",
      },
      {
        question: "Can I pay in instalments for retreats?",
        answer:
          "Yes. A 25% deposit reserves your place, and you can pay the balance in up to three instalments, as long as it is complete 60 days before arrival.",
      },
      {
        question: "Do you offer discounts for students?",
        answer:
          "Yes, full-time students receive 20% off memberships and class packs. We also keep a few community places on every retreat; write to us to ask.",
      },
    ],
  },
  {
    id: "cancellations",
    title: "Cancellations and health",
    items: [
      {
        question: "What is the cancellation policy?",
        answer:
          "Classes can be cancelled up to 12 hours before they start. Retreat deposits can be transferred or refunded (minus a 10% fee) more than 60 days before arrival. See our cancellation policy for full details.",
      },
      {
        question: "Can I pause my membership?",
        answer:
          "Yes, for up to two months a year, for travel, illness or simply life. Just send us a message.",
      },
      {
        question: "Can I practise if I am pregnant or injured?",
        answer:
          "Please consult a healthcare professional first, then tell your teacher before class. Many students practise safely with adapted options, and our Prenatal Yoga classes are designed for pregnancy.",
      },
    ],
  },
];

export const allFaqs: FAQ[] = faqGroups.flatMap((g) => g.items);

export const onlineStudioFaqs: FAQ[] = [
  faqGroups[1].items[0],
  faqGroups[1].items[1],
  faqGroups[1].items[2],
  faqGroups[1].items[3],
  {
    question: "Can I cancel my membership?",
    answer:
      "Yes, any time from your account, with no fees. You keep access until the end of your billing period.",
  },
];
