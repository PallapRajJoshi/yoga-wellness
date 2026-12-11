import type { Post } from "@/types";
import { unsplash } from "../site";

export const calmPosts: Post[] = [
  {
    slug: "meditation-for-beginners-5-minutes-a-day",
    title: "Meditation for beginners in 5 minutes a day",
    excerpt:
      "You do not need an hour, a cushion or an empty mind. Here is a simple five-minute practice you can start today.",
    category: "Calm and breath",
    date: "2026-02-10",
    authorSlug: "tenzin-lama",
    tags: ["meditation", "beginners", "daily habit"],
    image: {
      src: unsplash("1508672019048-805c876b67e2", 1400),
      alt: "A woman meditating with closed eyes in a calm, softly lit room",
    },
    intro:
      "Many people tell me they have tried meditation and failed, because their mind would not stop thinking. I smile, because a busy mind is not a sign of failure. It is simply where everyone begins. Meditation is not about stopping thoughts. It is about noticing where your attention has gone and gently bringing it back. Five minutes a day is a wonderful place to start.",
    sections: [
      {
        id: "why-five-minutes",
        heading: "Why five minutes is enough",
        paragraphs: [
          "Long sessions can feel daunting, and daunting things are easy to skip. Five minutes is short enough to fit into any day, which means you are far more likely to keep going. A small practice done most days tends to be more rewarding than a long one done rarely.",
          "Over time, many people find that these few quiet minutes ripple into the rest of the day. You may notice a little more space between something happening and your reaction to it. That is the quiet gift of practice.",
        ],
      },
      {
        id: "how-to-sit",
        heading: "How to sit",
        paragraphs: [
          "Sit in a way that is comfortable and steady. A chair is perfect: feet flat on the floor, back upright but not stiff, hands resting on your thighs. If you prefer the floor, sit on a firm cushion so your hips are higher than your knees.",
          "Let your eyes close, or rest your gaze softly on the floor in front of you. Relax your shoulders and jaw. There is no special posture to master; comfort matters more than form.",
        ],
      },
      {
        id: "the-practice",
        heading: "The five-minute practice",
        paragraphs: [
          "Minute one: arrive. Notice the feeling of your body on the chair or cushion, the contact of your feet with the floor, any sounds around you. You do not need to change anything.",
          "Minutes two to four: follow the breath. Feel the air coming in and going out, perhaps at the nostrils or in the gentle rise and fall of the belly. If it helps, count silently: one on the in-breath, two on the out-breath, up to ten, then begin again.",
          "When you notice your mind has wandered, and it will, many times, simply note it kindly and return to the breath. Each return is one repetition of the practice, like lifting a weight. There is no need to criticise yourself.",
          "Minute five: let go of the counting and simply sit. Then take a deeper breath, open your eyes slowly and notice how you feel before moving on with your day.",
        ],
      },
      {
        id: "making-it-a-habit",
        heading: "Making it a habit",
        paragraphs: [
          "Link your practice to something you already do every day, such as your morning tea or brushing your teeth. Practise in the same place if you can; the spot itself becomes a reminder.",
          "Use a gentle timer so you are not checking the clock. Some days will feel peaceful and some restless. Both count. If you miss a day, simply begin again the next.",
          "After a few weeks, you may like to try a guided class, where a teacher introduces different techniques such as body scanning or loving-kindness. Practising with others can make it easier to stay with it, and questions are always welcome.",
        ],
      },
    ],
    tryClassSlug: "meditation",
  },
  {
    slug: "three-breathing-practices-for-a-busy-workday",
    title: "Three breathing practices for a busy workday",
    excerpt:
      "Simple breathwork you can do at your desk, in a meeting break or on the way home. No mat required.",
    category: "Calm and breath",
    date: "2026-06-09",
    authorSlug: "anjali-sharma",
    tags: ["breathwork", "pranayama", "work"],
    image: {
      src: unsplash("1554244933-d876deb6b2ff", 1400),
      alt: "A woman meditating with her hands together in front of her chest",
    },
    healthNote: true,
    intro:
      "Your breath is the one yoga tool you carry everywhere. You cannot always roll out a mat in the middle of a working day, but you can always breathe. These three simple practices come from the Himalayan pranayama tradition and can be done quietly at a desk, in a car before you drive or in a quiet corner between meetings. Go gently, and return to normal breathing whenever you like.",
    sections: [
      {
        id: "the-long-out-breath",
        heading: "1. The long out-breath",
        paragraphs: [
          "This is the simplest practice and often the most useful. Sit comfortably and breathe in through your nose for a count of four. Then breathe out slowly, through your nose or softly through your mouth, for a count of six.",
          "Repeat for six to ten rounds. If six feels like too much, try four in and five out. The key is that the out-breath is a little longer than the in-breath, which many people find calming.",
          "Use it before a difficult conversation, after a stressful email, or whenever you notice your shoulders creeping towards your ears.",
        ],
      },
      {
        id: "box-breathing-himalayan-style",
        heading: "2. Square breathing",
        paragraphs: [
          "Imagine drawing a square with your breath. Breathe in for four counts, hold gently for four, breathe out for four and pause for four. That is one round.",
          "Keep the holds soft and easy; there should be no strain. If holding feels uncomfortable, simply skip the pauses and breathe in for four and out for four. Four or five rounds are plenty.",
          "Square breathing gives the mind something steady to follow, which can be helpful when you need focus, such as before a presentation.",
        ],
      },
      {
        id: "nadi-shodhana",
        heading: "3. Alternate nostril breathing (Nadi Shodhana)",
        paragraphs: [
          "This traditional practice is a little more involved, so save it for a quiet moment. Sit upright. Rest your left hand on your lap. Bring your right thumb to your right nostril and your ring finger to your left nostril.",
          "Close the right nostril and breathe in through the left. Close the left, open the right and breathe out through the right. Breathe in through the right, close it, open the left and breathe out through the left. That is one round.",
          "Practise five to ten slow rounds, then sit quietly for a minute. Many students describe feeling balanced and settled afterwards. If your nose is blocked, try it another day.",
        ],
      },
      {
        id: "building-breath-into-your-day",
        heading: "Building breath into your day",
        paragraphs: [
          "Choose small cues: each time you sit down after a meeting, each time you wait for the kettle, each time you close your laptop at the end of the day. Linking breath to habits you already have makes it far easier to remember.",
          "Remember that breathwork should always feel comfortable. If you feel light-headed, stop and breathe normally. If you are pregnant or have a medical condition, check with a healthcare professional before practising breath holds.",
          "If you would like to learn these techniques properly, join a short Pranayama class. Thirty minutes with a teacher can make home practice feel much easier.",
        ],
      },
    ],
    tryClassSlug: "pranayama",
  },
  {
    slug: "what-is-yoga-nidra",
    title: "What is Yoga Nidra?",
    excerpt:
      "Sometimes called yogic sleep, Yoga Nidra is a guided relaxation you do lying down. Here is what happens and why people love it.",
    category: "Calm and breath",
    date: "2026-08-18",
    authorSlug: "maya-gurung",
    tags: ["yoga nidra", "rest", "sleep routine"],
    image: {
      src: unsplash("1566501206188-5dd0cf160a0e", 1400),
      alt: "A woman meditating cross-legged in a bright room with soft white curtains",
    },
    intro:
      "If you have ever wished a yoga class could simply let you lie down and rest, Yoga Nidra may be your new favourite practice. It is a guided relaxation, done lying on your back under a blanket, in which you listen to a teacher's voice and let your attention move gently through the body. There is nothing to achieve and nothing to get right. Here is what to expect.",
    sections: [
      {
        id: "where-it-comes-from",
        heading: "Where it comes from",
        paragraphs: [
          "Yoga Nidra means yogic sleep. Its roots lie in older tantric relaxation practices, and the version most people practise today was shaped in the twentieth century into a clear, structured sequence that anyone can follow.",
          "The aim is to rest deeply while remaining gently aware, somewhere between waking and sleep. In practice, many people drift in and out, and that is completely fine.",
        ],
      },
      {
        id: "what-happens-in-a-session",
        heading: "What happens in a session",
        paragraphs: [
          "You lie down on a mat or bed with a pillow under your head, perhaps a cushion under your knees and a warm blanket over you. Your teacher invites you to settle, notice the sounds around you and let the body grow heavy.",
          "Next comes a sankalpa, a short, heartfelt intention phrased in the present tense, such as 'I am at ease'. You repeat it silently to yourself.",
          "Then your teacher guides your attention around the body, naming one part after another: right thumb, index finger, palm, wrist and so on. You simply notice each part as it is named. This is followed by awareness of the breath, sometimes contrasting sensations such as heavy and light, and a few gentle images.",
          "At the end you repeat your sankalpa, and your teacher slowly guides you back to the room. You stretch, roll onto your side and sit up in your own time.",
        ],
      },
      {
        id: "why-people-love-it",
        heading: "Why people love it",
        paragraphs: [
          "Most students describe Yoga Nidra as deeply restful. Because you are lying down and simply listening, it is wonderfully accessible: no flexibility, fitness or experience required.",
          "Many people like to use it in the evening as part of a calmer bedtime routine, or in the afternoon as a reset on a long day. It can be a lovely companion to more active practice, too.",
          "It is also a gentle way into meditation for people who find sitting still difficult. Lying down, with clear guidance, the mind often settles more easily.",
        ],
      },
      {
        id: "tips-for-your-first-practice",
        heading: "Tips for your first practice",
        paragraphs: [
          "Be warm. Body temperature drops as you relax, so a blanket and socks help. Dim the lights and silence your phone.",
          "Do not worry about falling asleep. If you drift off, you will still enjoy the rest, and your teacher's voice will guide you back. Over time, many people find they stay aware for longer.",
          "Try it a few times before you decide how you feel. Like any practice, it becomes more familiar and more enjoyable with repetition.",
        ],
      },
    ],
    tryClassSlug: "yoga-nidra",
  },
];
