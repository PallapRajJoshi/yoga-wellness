import type { Post } from "@/types";
import { unsplash } from "../site";

export const homePosts: Post[] = [
  {
    slug: "how-to-build-a-20-minute-home-practice",
    title: "How to build a 20-minute home practice",
    excerpt:
      "A simple structure for a short, balanced home practice that fits into a busy day, plus tips for actually keeping it up.",
    category: "Yoga at home",
    date: "2026-10-06",
    authorSlug: "sam-carter",
    tags: ["home practice", "routine", "online"],
    image: {
      src: unsplash("1599447421416-3414500d18a5", 1400),
      alt: "Two women practising yoga on mats in a bright room at home",
    },
    intro:
      "Live classes are wonderful, but some of the most rewarding practice happens on your own mat, at home, with nobody watching. The trouble is knowing what to do once you get there. Here is the simple twenty-minute structure I teach my online students. Once you know it, you can fill it with your favourite postures and make it your own.",
    sections: [
      {
        id: "set-up-your-space",
        heading: "Set up your space",
        paragraphs: [
          "You need less space than you think: a mat, a little room on each side and a wall nearby for balance. Keep a cushion and a blanket close. If you do not own blocks, two thick books work perfectly, and a belt or scarf makes a good strap.",
          "If you can, leave your mat rolled out somewhere you will see it. Removing small obstacles makes it much easier to start.",
        ],
      },
      {
        id: "the-twenty-minute-structure",
        heading: "The twenty-minute structure",
        paragraphs: [
          "Minutes 0 to 3: arrive. Sit or lie down and take a few slow breaths. Notice how your body and mind feel today. This tells you what kind of practice you need.",
          "Minutes 3 to 7: warm up. Gentle movement for the spine and joints: cat-cow, neck rolls, shoulder circles, a few easy lunges. Move with the breath.",
          "Minutes 7 to 15: main practice. Choose a short sequence. On an energetic day, try three rounds of Sun Salutations followed by warrior and triangle poses. On a tired day, choose gentle floor stretches or two or three supported Yin postures.",
          "Minutes 15 to 17: cool down. A twist and a forward fold to bring things back to calm.",
          "Minutes 17 to 20: rest. Lie down in savasana with a blanket. Do not skip this part; it is where the practice settles.",
        ],
      },
      {
        id: "listen-to-your-body",
        heading: "Listen to your body",
        paragraphs: [
          "Without a teacher in the room, it is up to you to choose wisely. Move slowly, keep your breath smooth and stay within a comfortable range. A mild stretch is fine; sharp or pinching pain is your signal to back off.",
          "If you are unsure about a posture, leave it out and ask your teacher in your next class. Online, we are always happy to answer questions in the chat before or after class.",
        ],
      },
      {
        id: "keeping-it-up",
        heading: "Keeping it up",
        paragraphs: [
          "Choose a regular time and treat it like an appointment: first thing in the morning, at lunch or before dinner. Two or three times a week is a great start.",
          "Keep a simple log, just a tick on a calendar. Seeing a row of ticks is surprisingly motivating. And on days when twenty minutes feels impossible, do five. Five minutes on the mat still counts.",
          "Finally, mix home practice with live classes. Classes bring new ideas, feedback and community; home practice helps you absorb them. Together, they make a steady, lasting habit.",
        ],
      },
    ],
    tryClassSlug: "himalayan-morning-flow",
  },
  {
    slug: "yoga-for-desk-workers",
    title: "Yoga for desk workers",
    excerpt:
      "Simple stretches and breathing you can do at your desk, plus a short end-of-day routine for people who sit a lot.",
    category: "Yoga at home",
    date: "2026-11-03",
    authorSlug: "priya-menon",
    tags: ["desk", "work", "back care", "chair yoga"],
    image: {
      src: unsplash("1600880292203-757bb62b4baf", 1400),
      alt: "Two colleagues sharing a cheerful high five across a desk",
    },
    healthNote: true,
    intro:
      "Many of my students spend most of their day sitting: at a desk, in meetings, in the car. By evening their shoulders feel tight, their necks stiff and their minds tired. The good news is that a few small movements during the day can help you feel more comfortable and alert. None of these need a mat or special clothes. Please move gently, and check with a healthcare professional first if you have pain or an injury.",
    sections: [
      {
        id: "notice-how-you-sit",
        heading: "Notice how you sit",
        paragraphs: [
          "Before any stretching, simply notice. Are your feet flat on the floor? Is your screen at eye level? Are your shoulders lifting towards your ears? Small adjustments to your set-up often make the biggest difference.",
          "Try to change position often. No posture is perfect for eight hours. Setting a gentle reminder every 45 minutes to stand up, walk to the window or fill your water glass is a simple habit with big rewards.",
        ],
      },
      {
        id: "five-desk-stretches",
        heading: "Five desk stretches",
        paragraphs: [
          "1. Seated cat-cow. Sit towards the front of your chair, hands on your knees. Inhale, lift your chest and look slightly up; exhale, round your back and let your head drop. Repeat five times.",
          "2. Seated twist. Sit tall, place your right hand on the outside of your left knee and your left hand on the back of the chair. Gently turn to the left, then repeat on the other side.",
          "3. Shoulder rolls and neck release. Roll your shoulders slowly back five times. Then let your right ear drop towards your right shoulder for three breaths, and change sides.",
          "4. Wrist and finger stretch. Extend one arm, palm up, and gently draw the fingers back with the other hand. Then make soft fists and circle the wrists.",
          "5. Standing forward fold. Stand up, bend your knees generously and fold forward, letting your head and arms hang. Rise slowly, one vertebra at a time.",
        ],
      },
      {
        id: "breathe-between-tasks",
        heading: "Breathe between tasks",
        paragraphs: [
          "Between tasks, take five slow breaths with a slightly longer out-breath: in for four, out for six. It takes less than a minute and is a simple way to reset before the next thing.",
          "Many students tell me this small pause is the habit they keep most easily, because nobody even notices you doing it.",
        ],
      },
      {
        id: "an-end-of-day-routine",
        heading: "An end-of-day routine",
        paragraphs: [
          "When you finish work, try ten minutes on the floor: a few rounds of cat-cow on hands and knees, a low lunge on each side for the front of the hips, child's pose, and then lie with your legs resting up a wall or on the seat of a chair.",
          "This small ritual also helps mark the end of the working day, which is especially valuable if you work from home.",
          "If you would like more guidance, our Back Care Yoga classes run at lunchtime, and our Yoga for Desk Workers workshop teaches a full routine. It is gentle yoga, not a treatment, but many students find it a lovely way to feel more at ease.",
        ],
      },
    ],
    tryClassSlug: "back-care",
  },
  {
    slug: "ayurveda-basics-simple-daily-routine-dinacharya",
    title: "Ayurveda basics: a simple daily routine (dinacharya)",
    excerpt:
      "Ayurveda's daily routine is about rhythm, not rules. Here are seven simple habits to try, one at a time.",
    category: "Yoga at home",
    date: "2026-12-01",
    authorSlug: "kavita-joshi",
    tags: ["ayurveda", "dinacharya", "routine"],
    image: {
      src: unsplash("1512621776951-a57141f2eefd", 1400),
      alt: "A colourful bowl of fresh vegetables, chickpeas and greens",
    },
    healthNote: true,
    intro:
      "Ayurveda, the traditional wellbeing system of India and Nepal, places great value on daily rhythm. Its word for this is dinacharya, the daily routine. The idea is simple: when we wake, eat, move and rest at fairly steady times, life often feels a little more balanced. You do not need to adopt everything at once. Try one habit for a week, then add another. Ayurveda is lifestyle guidance, not a replacement for medical care.",
    sections: [
      {
        id: "morning",
        heading: "Morning",
        paragraphs: [
          "1. Wake at a steady time. Traditionally, Ayurveda suggests waking early, around sunrise. Even if that is not realistic for you, waking at roughly the same time each day is a helpful anchor.",
          "2. Warm water first. Begin with a cup of warm water, perhaps with a slice of fresh ginger or a squeeze of lemon. Many people find it a gentle, pleasant way to start the day before tea or coffee.",
          "3. Tongue scraping and oral care. A simple steel tongue scraper, used gently before brushing your teeth, is a classic Ayurvedic habit for feeling fresh in the morning.",
          "4. A little movement and breath. A few Sun Salutations, a short walk or five minutes of pranayama help mark the beginning of the day. Even three minutes counts.",
        ],
      },
      {
        id: "midday",
        heading: "Midday",
        paragraphs: [
          "5. Make lunch your main meal. Ayurveda considers midday the time when digestion is strongest. If you can, enjoy a warm, satisfying lunch and a lighter dinner. Eat sitting down, without a screen, and take your time.",
          "A short, easy walk after meals is another traditional suggestion that many people enjoy.",
        ],
      },
      {
        id: "evening",
        heading: "Evening",
        paragraphs: [
          "6. Eat a light, early dinner. A simple soup, dal or vegetables, ideally two to three hours before bed, often feels comfortable and leaves time to wind down.",
          "7. Wind down gently. Dim the lights, put screens away an hour before bed if you can, and try a relaxing ritual: a warm drink, a short Yoga Nidra or a gentle foot massage with a little warm oil. Going to bed at a steady time, around ten, completes the daily rhythm.",
        ],
      },
      {
        id: "the-doshas-briefly",
        heading: "The doshas, briefly",
        paragraphs: [
          "You may have heard of the three doshas: Vata, Pitta and Kapha. In Ayurveda these describe qualities found in everyone, such as lightness, warmth and steadiness. A consultation can help you understand your own tendencies and adjust your routine to suit you and the season.",
          "But you do not need to know your dosha to benefit from a steady routine. Regular sleep, warm simple meals and a little daily movement suit almost everyone.",
        ],
      },
      {
        id: "start-small",
        heading: "Start small",
        paragraphs: [
          "Choose the habit that feels easiest and begin there. Notice how you feel after a week or two. Then, if you like, add one more. Small habits, kept gently, matter far more than a perfect plan abandoned after three days.",
          "If you have a medical condition, are pregnant or take medication, please talk to your doctor before making changes to your diet or routine.",
        ],
      },
    ],
    tryClassSlug: "pranayama",
  },
];
