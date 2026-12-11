import type { Post } from "@/types";
import { unsplash } from "../site";

export const startHerePosts: Post[] = [
  {
    slug: "your-first-yoga-class-what-to-expect",
    title: "Your first yoga class: what to expect",
    excerpt:
      "Nervous about your first class? Here is exactly what happens, from the moment you arrive to the quiet rest at the end.",
    category: "Start here",
    date: "2026-03-04",
    authorSlug: "anjali-sharma",
    tags: ["beginners", "first class", "hatha"],
    image: {
      src: unsplash("1575052814086-f385e2e2ad1b", 1400),
      alt: "A student holding a gentle standing posture on a wooden studio floor",
    },
    intro:
      "Almost everyone feels a little nervous before their first yoga class. Will I be the least flexible person there? Will I know what to do? Will everyone be watching? After twelve years of welcoming new students, I can promise you that the reality is far gentler than the worry. Here is an honest guide to what really happens, so you can arrive feeling ready.",
    sections: [
      {
        id: "before-you-arrive",
        heading: "Before you arrive",
        paragraphs: [
          "Eat lightly an hour or two before class. A full stomach makes twists and forward folds uncomfortable, but you do not want to feel faint either. A banana or a handful of nuts is plenty. Bring a bottle of water and, if you have one, a mat. In our Pokhara studio we have mats, blocks and blankets for everyone.",
          "Wear clothes you can move and breathe in. Leggings or soft trousers and a T-shirt that will not ride up are perfect. You do not need special yoga clothes, and you will practise barefoot.",
          "If you are joining online, find a space about the size of a mat with a little room on each side. Close the door, silence your phone and log in five minutes early. In person, aim to arrive ten minutes before the start so there is time to settle.",
        ],
      },
      {
        id: "the-first-few-minutes",
        heading: "The first few minutes",
        paragraphs: [
          "Your teacher will say hello and may ask whether you have any injuries or health conditions. This is not a test. It simply helps them suggest the right options for you. If you would rather not say it in front of others, tell them quietly before class or send a private message online.",
          "Class usually begins sitting or lying down, with a few minutes of quiet breathing. This is a chance to arrive, let the day settle and notice how you feel. If sitting cross-legged is uncomfortable, sit on a cushion or a chair. There is no wrong way to sit.",
        ],
      },
      {
        id: "moving-through-the-class",
        heading: "Moving through the class",
        paragraphs: [
          "Next come the postures. In a beginner or Hatha class we move slowly, holding each shape for a few breaths. Your teacher will explain where to place your hands and feet, and will offer easier and stronger versions. Choose the one that feels steady and comfortable today.",
          "Look at your teacher rather than your neighbours. Every body is different, and the person beside you may have practised for years. Yoga is not a performance, and there is no prize for going deeper.",
          "If something hurts, ease off. The mild sensation of a stretch is normal, but sharp or pinching pain is your signal to stop. Rest in child's pose, or simply sit and breathe, and rejoin whenever you are ready. Resting is part of the practice, not a failure.",
        ],
      },
      {
        id: "the-final-rest",
        heading: "The final rest",
        paragraphs: [
          "Every class ends with savasana, a few minutes lying still on your back. It can feel strange to do nothing at first, but many students come to love this part most. It is a moment to let the practice settle before you return to your day.",
          "If lying flat is uncomfortable, bend your knees or place a cushion under them. You can cover yourself with a blanket. It is perfectly fine if you drift off; your teacher will gently bring everyone back.",
        ],
      },
      {
        id: "after-class",
        heading: "After class",
        paragraphs: [
          "Take a moment before you rush off. Drink some water, and notice how you feel. Many people describe feeling a little calmer or lighter. Some feel nothing in particular, and that is fine too. Yoga tends to reveal itself slowly, over weeks rather than in a single hour.",
          "Ask your teacher any questions. We love them. And if you enjoyed it, try to come back within a week, while the postures are still fresh. Two or three classes in, the shapes start to feel familiar and the nerves fade away.",
        ],
      },
    ],
    tryClassSlug: "gentle-beginners",
  },
  {
    slug: "hatha-vs-vinyasa-vs-yin-explained",
    title: "Hatha vs Vinyasa vs Yin, explained simply",
    excerpt:
      "Three of the most popular yoga styles, three very different experiences. Here is how to choose the one that suits you today.",
    category: "Start here",
    date: "2026-04-15",
    authorSlug: "rohan-thapa",
    tags: ["styles", "hatha", "vinyasa", "yin"],
    image: {
      src: unsplash("1599901860904-17e6ed7083a0", 1400),
      alt: "A woman moving through a flowing yoga sequence in natural light",
    },
    intro:
      "Look at any yoga schedule and you will see a list of names that can feel like a foreign language. Hatha, Vinyasa and Yin are three of the most common, and they offer quite different experiences. None is better than the others. The right one depends on your body, your mood and what you would like from your practice. Here is a simple guide.",
    sections: [
      {
        id: "hatha-steady-and-clear",
        heading: "Hatha: steady and clear",
        paragraphs: [
          "Hatha is the root from which most modern styles grew. In a Hatha class you move into a posture, stay for a few breaths, then come out and rest or move to the next one. The pace is unhurried, which leaves time to learn alignment and notice how each shape feels.",
          "Because it is slower, Hatha is a wonderful place to begin. You learn the names and shapes that appear in almost every other style, and you build a steady foundation of strength and balance. Many experienced students return to Hatha again and again for its sense of calm and clarity.",
          "Choose Hatha if you are new, if you like clear instructions, or if you want a balanced class that leaves you feeling both stretched and steady.",
        ],
      },
      {
        id: "vinyasa-flowing-and-warm",
        heading: "Vinyasa: flowing and warm",
        paragraphs: [
          "Vinyasa means placing in a special way, and in practice it means linking movement with breath. You inhale to lift, exhale to fold, and the postures flow one into the next like a slow dance. Sun Salutations are the classic example.",
          "Vinyasa is more dynamic than Hatha. You will get warm, your heart rate will rise a little and the class has a lovely rhythm that many people find absorbing. A good teacher always offers simpler options and builds gradually, so it is not about speed.",
          "Choose Vinyasa when you would like energy, a bit of strength and the feeling of moving with your breath. It suits people who have taken a few classes and enjoy being active.",
        ],
      },
      {
        id: "yin-slow-and-still",
        heading: "Yin: slow and still",
        paragraphs: [
          "Yin is the quiet opposite of Vinyasa. Most postures are seated or lying down, and you stay in each one for three to five minutes, supported by bolsters, blocks and blankets. Instead of effort, the invitation is to soften and let gravity do the work.",
          "Holding still for that long can be surprisingly interesting. The mind wanders, sensations shift, and you practise simply staying with whatever arises. Many students find Yin a lovely way to slow down after a busy day, and it pairs well with more active styles during the week.",
          "Choose Yin when you want to rest, unwind in the evening or explore gentle flexibility without any rush.",
        ],
      },
      {
        id: "how-to-choose",
        heading: "How to choose",
        paragraphs: [
          "A simple way to decide is to ask yourself how you feel right now. Tired and scattered? Try Yin. Sluggish and in need of a lift? Try Vinyasa. Somewhere in the middle, or completely new? Start with Hatha.",
          "Over time, many students enjoy a mix: one or two flowing classes for energy, one Hatha class for foundations and one Yin class for rest. That balance is very much in the spirit of Himalayan yoga, which values steadiness over intensity.",
          "Whatever you choose, tell your teacher it is your first time with that style. They will help you find your way, and you can always come back to a different style tomorrow.",
        ],
      },
    ],
    tryClassSlug: "hatha",
  },
  {
    slug: "10-gentle-poses-for-complete-beginners",
    title: "10 gentle poses for complete beginners",
    excerpt:
      "Ten simple postures you will meet in almost every class, with easy options so you can try them safely at home.",
    category: "Start here",
    date: "2026-05-20",
    authorSlug: "priya-menon",
    tags: ["beginners", "poses", "home practice"],
    image: {
      src: unsplash("1544367567-0f2fcb009e0b", 1400),
      alt: "A woman practising a gentle seated stretch on a mat in soft daylight",
    },
    healthNote: true,
    intro:
      "You do not need to know dozens of postures to enjoy yoga. A small handful appears in almost every class, and learning them well makes everything else easier. Here are ten gentle poses I teach to every new student, with simple options. Move slowly, breathe through your nose if you can, and stop if anything feels sharp or uncomfortable.",
    sections: [
      {
        id: "standing-poses",
        heading: "Standing poses",
        paragraphs: [
          "1. Mountain pose (Tadasana). Stand with your feet hip-width apart, arms by your sides. Feel your weight spread evenly through your feet and let the crown of your head lift gently. It looks simple, but it teaches the posture you will return to all day.",
          "2. Standing side stretch. From mountain, raise your arms and lean gently to one side, then the other. Keep both feet grounded. If raising your arms is uncomfortable, place one hand on your hip.",
          "3. Tree pose (Vrikshasana). Shift your weight onto one foot and rest the other against your ankle, calf or inner thigh, never on the knee. Hold a wall or chair for balance. Wobbling is part of the fun.",
          "4. Warrior II (Virabhadrasana II). Step your feet wide, turn one foot out and bend that knee over the ankle. Stretch your arms out to the sides and gaze over your front hand. Shorten your stance if your legs tire.",
        ],
      },
      {
        id: "on-hands-and-knees",
        heading: "On hands and knees",
        paragraphs: [
          "5. Cat-cow. On hands and knees, inhale as you lift your chest and tailbone, exhale as you round your spine. This slow movement is a lovely way to wake up the back. If your knees are sensitive, fold your mat or use a cushion.",
          "6. Child's pose (Balasana). Sit back towards your heels and rest your forehead on the mat or a cushion, arms forward or by your sides. This is your resting pose: come here whenever you need a break, in any class.",
          "7. Downward-facing dog (Adho Mukha Svanasana). From hands and knees, tuck your toes and lift your hips up and back. Keep your knees as bent as you like; a long spine matters more than straight legs. You can also practise it with your hands on a wall.",
        ],
      },
      {
        id: "seated-and-lying-poses",
        heading: "Seated and lying poses",
        paragraphs: [
          "8. Easy seated pose (Sukhasana). Sit cross-legged on a folded blanket or cushion so your hips are higher than your knees. Rest your hands on your thighs. A chair is a perfectly good alternative.",
          "9. Bridge pose (Setu Bandhasana). Lie on your back, knees bent and feet flat. Press into your feet and lift your hips a little, then lower slowly. Keep it small and comfortable.",
          "10. Savasana. Lie on your back, legs relaxed and arms by your sides, palms up. Close your eyes and let your breath be natural for a few minutes. Place a cushion under your knees if your lower back feels tight.",
        ],
      },
      {
        id: "putting-them-together",
        heading: "Putting them together",
        paragraphs: [
          "Try moving through all ten in order, holding each for three to five slow breaths. It takes about fifteen minutes and makes a simple, balanced home practice. Start with mountain and finish with savasana.",
          "Above all, be kind to yourself. Some days your body will feel loose and some days stiff, and both are normal. The goal is not to look like a photograph but to feel steady and comfortable in each shape.",
          "When you feel ready, join a beginners class so a teacher can check your alignment and offer personal options. You will be surprised how quickly these shapes start to feel like old friends.",
        ],
      },
    ],
    tryClassSlug: "gentle-beginners",
  },
];
