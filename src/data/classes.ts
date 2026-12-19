import type { YogaClass } from "@/types";
import { unsplash } from "./site";

export const classes: YogaClass[] = [
  {
    slug: "hatha",
    name: "Hatha Yoga",
    short: "Slow, steady postures with breath awareness. The root of it all.",
    description:
      "Hatha is where most yoga begins, and where many students happily stay. We move slowly, holding each posture for a few calm breaths so there is time to notice how it feels and to learn how to move with care. Your teacher explains alignment in simple words and offers easier and stronger options throughout. Classes open with breath awareness, move through standing, seated and lying postures, and close with a long, quiet rest. It is unhurried, kind and steady, and you will leave knowing a little more about your body and your breath than when you arrived.",
    goodFor: ["Building a foundation", "Learning alignment", "A calmer mind"],
    level: "All levels",
    durationMinutes: 60,
    intensity: 2,
    whatToBring: [
      "A yoga mat (props provided in person)",
      "Comfortable clothes",
      "A blanket for the final rest",
      "Water",
    ],
    flow: [
      {
        title: "Arrive and breathe",
        text: "A few minutes seated or lying down, noticing the breath and letting the day settle.",
      },
      {
        title: "Warm up gently",
        text: "Easy movements for the spine, hips and shoulders to wake the body up.",
      },
      {
        title: "Steady postures",
        text: "Standing, balancing and seated postures, each held for a few breaths with clear guidance.",
      },
      {
        title: "Long rest",
        text: "Savasana: ten quiet minutes lying still, covered with a blanket if you like.",
      },
    ],
    image: {
      src: unsplash("1575052814086-f385e2e2ad1b", 1200),
      alt: "A student holding a gentle standing posture on a wooden studio floor",
    },
  },
  {
    slug: "vinyasa",
    name: "Vinyasa Flow",
    short: "Breath-linked movement that flows from pose to pose.",
    description:
      "In Vinyasa we link each movement to an inhale or an exhale, so the class becomes a steady, flowing rhythm. The pace is lively but never rushed, and every sequence builds gradually, starting with Sun Salutations and moving into standing flows, balances and a few stronger shapes. Teachers offer simpler options at every step, so if you have a little experience you will feel at home. Expect to feel warm, focused and a bit brighter afterwards. We always slow down at the end with stretches and a final rest, so you leave energised rather than tired.",
    goodFor: ["Energy", "Strength", "Rhythm"],
    level: "Level 1 to 2",
    durationMinutes: 60,
    intensity: 3,
    whatToBring: ["A yoga mat", "Water", "A small towel"],
    flow: [
      { title: "Centre", text: "A short moment to arrive and find the steady Ujjayi breath." },
      {
        title: "Sun Salutations",
        text: "Rounds of breath-linked movement to build warmth through the whole body.",
      },
      {
        title: "Flowing sequence",
        text: "Standing flows, balances and a peak posture, always with options.",
      },
      {
        title: "Cool down and rest",
        text: "Floor stretches, a gentle twist and a calm final rest.",
      },
    ],
    image: {
      src: unsplash("1599901860904-17e6ed7083a0", 1200),
      alt: "A woman moving through a flowing yoga sequence in natural light",
    },
  },
  {
    slug: "yin",
    name: "Yin Yoga",
    short: "Long, quiet holds supported by props. Soft and restful.",
    description:
      "Yin is the slow, still side of yoga. Most postures are seated or lying down, and we stay in each one for three to five minutes, supported by bolsters, blocks and blankets so the body can soften on its own. There is no effort to push deeper: you find a gentle edge and simply breathe. Your teacher offers quiet guidance, a few short readings and plenty of silence. Many students find Yin a lovely balance to busy days or more active practice. Evening classes are especially popular as a way to slow down before bed.",
    goodFor: ["Slowing down", "Flexibility", "Evening unwinding"],
    level: "All levels",
    durationMinutes: 75,
    intensity: 1,
    whatToBring: ["A yoga mat", "Two cushions or blocks", "A blanket", "A warm layer"],
    flow: [
      { title: "Settle", text: "Lie down, find comfort and let the breath slow." },
      {
        title: "First holds",
        text: "Gentle postures for the hips and spine, held for three minutes each.",
      },
      {
        title: "Deeper stillness",
        text: "Longer holds with props, quiet guidance and space to simply be.",
      },
      { title: "Rest", text: "A long savasana to let everything settle." },
    ],
    image: {
      src: unsplash("1588286840104-8957b019727f", 1200),
      alt: "A student resting in a supported forward fold with props",
    },
  },
  {
    slug: "gentle-beginners",
    name: "Gentle Yoga for Beginners",
    short: "Step-by-step basics, chair options and lots of rest.",
    description:
      "This is the class for anyone who feels unsure about starting yoga. We go step by step, explaining each posture clearly and showing how to use a chair, a wall or a cushion to make it comfortable. Nothing is rushed, and there is rest between every few movements. You will learn the basic shapes that appear in most classes, a simple breathing practice and how to listen to your body. It is perfect for first-timers, people returning after a long break, or anyone who feels stiff. No flexibility, fitness or special clothes needed.",
    goodFor: ["First-timers", "Returning after a break", "Stiff bodies"],
    level: "Beginner",
    durationMinutes: 45,
    intensity: 1,
    whatToBring: ["A yoga mat", "A sturdy chair", "A cushion", "Water"],
    flow: [
      {
        title: "Hello and questions",
        text: "Your teacher explains the class and invites any questions.",
      },
      {
        title: "Chair warm-up",
        text: "Simple seated movements for the neck, shoulders and spine.",
      },
      {
        title: "Basic postures",
        text: "Mountain, cat-cow, gentle lunges and child's pose, taught step by step.",
      },
      { title: "Breath and rest", text: "A slow breathing practice and a comfortable final rest." },
    ],
    image: {
      src: unsplash("1544367567-0f2fcb009e0b", 1200),
      alt: "A woman practising a gentle seated stretch on a mat in soft daylight",
    },
  },
  {
    slug: "prenatal",
    name: "Prenatal Yoga",
    short: "Gentle movement, breath and rest adapted for pregnancy.",
    description:
      "A calm, caring class for every trimester. We focus on comfortable movement, steady breathing and plenty of time to rest, with every posture adapted for pregnancy and lots of cushions and support. Your teacher will ask how you are feeling at the start of each class and offer options for each stage. You will learn breathing practices you can return to at home, gentle stretches for the hips and back, and simple ways to relax. Many students also enjoy the sense of community, meeting others at a similar stage. You are always welcome to do less.",
    goodFor: ["Feeling supported", "Breathing practice", "Community"],
    level: "All trimesters",
    durationMinutes: 60,
    intensity: 1,
    whatToBring: [
      "A yoga mat",
      "Two cushions or a bolster",
      "Water",
      "Approval from your midwife or doctor",
    ],
    healthNote: true,
    flow: [
      {
        title: "Check in",
        text: "A short circle to share how you feel today and anything your teacher should know.",
      },
      { title: "Breath", text: "Slow, comfortable breathing practices you can use at home." },
      {
        title: "Gentle movement",
        text: "Supported standing and seated postures, adapted to each trimester.",
      },
      { title: "Side-lying rest", text: "A long, cosy rest on your side with plenty of cushions." },
    ],
    image: {
      src: unsplash("1573590330099-d6c7355ec595", 1200),
      alt: "A pregnant woman sitting comfortably on a mat with her hands resting on her belly",
    },
  },
  {
    slug: "meditation",
    name: "Meditation",
    short: "Guided sitting practice: breath focus, body scan, loving-kindness.",
    description:
      "Simple guided meditation in the Himalayan tradition. Each session uses one clear technique, such as following the breath, a slow body scan or loving-kindness, explained in plain language before we begin. You can sit on a cushion, on a chair or even lie down: there is no special posture to master. Thoughts will come and go, and that is completely normal; we practise gently returning. Thirty minutes is enough to feel a difference in your day, and many students use these classes to build a short daily habit they can keep at home.",
    goodFor: ["Focus", "Quiet", "A daily habit"],
    level: "All levels",
    durationMinutes: 30,
    intensity: 1,
    whatToBring: ["A cushion or chair", "A warm shawl"],
    flow: [
      {
        title: "Find your seat",
        text: "Get comfortable on a cushion or chair, with tips for an easy posture.",
      },
      { title: "Learn the technique", text: "A short, clear explanation of today's practice." },
      { title: "Guided practice", text: "Around twenty minutes of gentle guidance and silence." },
      { title: "Close and share", text: "A quiet close and a moment for questions." },
    ],
    image: {
      src: unsplash("1508672019048-805c876b67e2", 1200),
      alt: "A woman meditating with closed eyes in a calm, softly lit room",
    },
  },
  {
    slug: "pranayama",
    name: "Pranayama (Breathwork)",
    short: "Traditional breathing techniques such as Nadi Shodhana and Ujjayi.",
    description:
      "Pranayama means working with the breath. In this class we learn traditional techniques, such as Nadi Shodhana (alternate nostril breathing), Ujjayi (the soft ocean breath) and simple breath counting, slowly and safely. Each practice is explained step by step, and you can always return to natural breathing or rest. We sit comfortably throughout, on a cushion or a chair. Many students find that a short breath practice supports a calmer mood and makes meditation feel easier. It is a lovely class on its own, or as preparation for the meditation class that often follows.",
    goodFor: ["Steady breath", "Calm", "Preparation for meditation"],
    level: "All levels",
    durationMinutes: 30,
    intensity: 1,
    whatToBring: ["A cushion or chair", "Water", "Tissues"],
    healthNote: true,
    flow: [
      { title: "Notice the breath", text: "Sit comfortably and observe your natural breath." },
      { title: "Lengthen", text: "Simple counting to make the out-breath a little longer." },
      {
        title: "Traditional technique",
        text: "Learn Nadi Shodhana or Ujjayi, practised in short rounds.",
      },
      { title: "Stillness", text: "A few minutes of quiet sitting to feel the effects." },
    ],
    image: {
      src: unsplash("1510894347713-fc3ed6fdf539", 1200),
      alt: "A person sitting cross-legged with eyes closed, breathing slowly",
    },
  },
  {
    slug: "yoga-nidra",
    name: "Yoga Nidra",
    short: "Guided deep relaxation, lying down.",
    description:
      "Yoga Nidra, sometimes called yogic sleep, is a guided relaxation practised lying down. You simply get comfortable under a blanket and listen as your teacher guides your attention through the body, the breath and a few gentle images. There is nothing to do and nothing to get right. Many students find it deeply restful, and it is a lovely practice for evenings or for anyone wanting to support a better sleep routine. It is fine to drift off; your teacher's voice will gently guide you back at the end. No yoga experience needed at all.",
    goodFor: ["Rest", "Better sleep routines", "Letting go of tension"],
    level: "All levels",
    durationMinutes: 45,
    intensity: 1,
    whatToBring: ["A mat or bed", "A pillow", "A warm blanket", "An eye cover (optional)"],
    flow: [
      { title: "Get cosy", text: "Lie down with a pillow and blanket and settle in." },
      { title: "Sankalpa", text: "Set a short, heartfelt intention for your practice." },
      {
        title: "Guided journey",
        text: "Attention moves through the body, breath and gentle images.",
      },
      { title: "Return slowly", text: "A soft return to waking, with time to stretch and sit up." },
    ],
    image: {
      src: unsplash("1566501206188-5dd0cf160a0e", 1200),
      alt: "A woman meditating cross-legged in a bright room with soft white curtains",
    },
  },
  {
    slug: "himalayan-morning-flow",
    name: "Himalayan Morning Flow",
    short: "A short sunrise-inspired sequence with Sun Salutations.",
    description:
      "Our short morning class is inspired by sunrise practice in the Himalayan foothills. In thirty minutes we move through a few breaths, gentle warm-ups and steady rounds of Sun Salutations, then finish with a short stretch and a moment of stillness. It is designed for busy mornings: long enough to wake up body and mind, short enough to fit before work. Doing it a few times a week is a simple way to build a consistent habit. Level 1 means you will enjoy it most if you have taken a few classes, but options are always offered.",
    goodFor: ["Busy mornings", "A consistent habit", "Gentle energy"],
    level: "Level 1",
    durationMinutes: 30,
    intensity: 2,
    whatToBring: ["A yoga mat", "Water"],
    flow: [
      { title: "Three breaths", text: "Stand tall and take three slow breaths to greet the day." },
      { title: "Wake up", text: "Easy movements for the spine and joints." },
      { title: "Sun Salutations", text: "Several rounds, gradually building warmth and rhythm." },
      { title: "Stillness", text: "A short stretch and one quiet minute before your day begins." },
    ],
    image: {
      src: unsplash("1524863479829-916d8e77f114", 1200),
      alt: "A person standing on a mountain ridge at sunrise above a golden valley",
    },
  },
  {
    slug: "back-care",
    name: "Back Care Yoga",
    short: "Gentle mobility and core work for everyday posture awareness.",
    description:
      "A gentle class built around everyday movement: easy mobility for the spine, hips and shoulders, simple core work and plenty of rest. We take time to notice posture habits from sitting and standing, and learn small movements you can repeat at your desk. Everything is slow and well explained, with lots of options on the floor or on a chair. This class is popular with desk workers and anyone wanting to feel more at ease in their body. It is a yoga class, not a treatment, so please check with a healthcare professional first if you have back pain.",
    goodFor: ["Desk workers", "Posture awareness", "Gentle core strength"],
    level: "Beginner",
    durationMinutes: 45,
    intensity: 1,
    whatToBring: ["A yoga mat", "A cushion", "A chair (optional)"],
    healthNote: true,
    extraNote: "Not a treatment. Please consult a healthcare professional if you have back pain.",
    flow: [
      { title: "Notice", text: "A short body scan to notice how your back feels today." },
      { title: "Mobilise", text: "Slow, easy movements for the spine, hips and shoulders." },
      { title: "Support", text: "Gentle core and posture work, on the floor or a chair." },
      { title: "Release", text: "Supported rest with the legs raised or knees bent." },
    ],
    image: {
      src: unsplash("1571019613454-1cb2f99b2d8b", 1200),
      alt: "A woman doing gentle core work on a mat in a bright room",
    },
  },
];

export const getClass = (slug: string) => classes.find((c) => c.slug === slug);

export const whatToExpect = {
  eyebrow: "New to yoga?",
  title: "What to expect in your first class",
  items: [
    {
      title: "Arrive a little early",
      text: "Come 10 minutes early in person, or log in 5 minutes early online, so there is time to say hello.",
    },
    {
      title: "Wear something comfortable",
      text: "Soft clothes you can move and breathe in. You will practise barefoot.",
    },
    {
      title: "Bring water and a mat",
      text: "Mats, blocks and blankets are available in our Gurugram studio. At home, a cushion and blanket help.",
    },
    {
      title: "Share injuries privately",
      text: "Tell your teacher about any injury or condition before class, quietly and in confidence.",
    },
    {
      title: "Rest whenever you need",
      text: "Child's pose or simply sitting is always welcome. Nobody is watching or judging.",
    },
    {
      title: "No experience needed",
      text: "You do not need to be flexible, fit or calm. That is what practice is for.",
    },
  ],
};
