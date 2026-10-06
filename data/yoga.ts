import type { Cta, Faq, ImageRef } from "./types";

export type YogaLevel = "All levels" | "Beginner" | "Intermediate" | "Gentle";

export type YogaClass = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  level: YogaLevel;
  duration: string;
  intensity: 1 | 2 | 3;
  image: ImageRef;
  tags: string[];
};

export const yoga = {
  seo: {
    title: "Yoga Classes — Online Group & 1-to-1",
    description:
      "Hatha, vinyasa, power, beginner, women's, kids and chair yoga in small online groups or private 1-to-1 sessions. Find the class that fits you.",
  },

  hero: {
    eyebrow: "Yoga & movement",
    title: "Move slowly. Breathe *fully.* Grow *steadily.*",
    text: "From your very first sun salutation to a strong, steady flow — small classes and patient teachers who notice how you move and adapt every posture to your body.",
    image: { src: "/images/yoga-hero.jpg", alt: "Student holding a calm warrior pose in a light-filled studio" } as ImageRef,
    primary: { label: "Find your class", href: "#class-finder" } as Cta,
    secondary: { label: "View the schedule", href: "#schedule" } as Cta,
    facts: [
      { value: "12", label: "max per class" },
      { value: "8", label: "styles taught" },
      { value: "45–75", label: "minute sessions" },
    ],
  },

  classes: {
    eyebrow: "Our classes",
    title: "A practice for *every* body and *every* season.",
    description: "Each class is taught by a certified teacher who offers variations for every level — props are always encouraged.",
    items: [
      {
        slug: "hatha",
        name: "Hatha Yoga",
        tagline: "Grounding foundations",
        description: "Steady, held postures and mindful breathing to build alignment, balance and a calm, focused mind.",
        level: "All levels",
        duration: "60 min",
        intensity: 1,
        image: { src: "/images/class-hatha.jpg", alt: "Student in a steady tree pose" },
        tags: ["Alignment", "Balance", "Calm"],
      },
      {
        slug: "power",
        name: "Power Yoga",
        tagline: "Strength with steadiness",
        description: "A dynamic, strength-building practice that raises your heart rate while keeping the breath smooth and unhurried.",
        level: "Intermediate",
        duration: "60 min",
        intensity: 3,
        image: { src: "/images/class-power.jpg", alt: "Student holding a strong plank variation" },
        tags: ["Strength", "Stamina", "Core"],
      },
      {
        slug: "vinyasa",
        name: "Vinyasa Flow",
        tagline: "Breath-led movement",
        description: "Creative sequences that link each movement to an inhale or exhale — fluid, energising and quietly meditative.",
        level: "All levels",
        duration: "60 min",
        intensity: 2,
        image: { src: "/images/class-vinyasa.jpg", alt: "Student flowing from downward dog into a lunge" },
        tags: ["Flow", "Energy", "Breath"],
      },
      {
        slug: "beginner",
        name: "Beginner Yoga",
        tagline: "Start right here",
        description: "A gentle, step-by-step introduction to the core postures, breathing and safe alignment. No flexibility required.",
        level: "Beginner",
        duration: "45 min",
        intensity: 1,
        image: { src: "/images/class-beginner.jpg", alt: "Teacher guiding a beginner into child's pose" },
        tags: ["Foundations", "Confidence", "Safety"],
      },
      {
        slug: "women",
        name: "Yoga for Women",
        tagline: "Cycle-aware practice",
        description: "Practices that honour your cycle and life stage — supportive for hormonal balance, pelvic health and stress.",
        level: "All levels",
        duration: "60 min",
        intensity: 2,
        image: { src: "/images/class-women.jpg", alt: "Women practising a supported hip opener together" },
        tags: ["Hormonal balance", "Pelvic health", "Restore"],
      },
      {
        slug: "kids",
        name: "Kids Yoga",
        tagline: "Play, balance & calm",
        description: "Animal poses, breathing games and story-led movement that build focus, coordination and confidence for ages 5–12.",
        level: "All levels",
        duration: "45 min",
        intensity: 1,
        image: { src: "/images/class-kids.jpg", alt: "Children laughing in a playful balancing pose" },
        tags: ["Focus", "Coordination", "Fun"],
      },
      {
        slug: "chair",
        name: "Senior & Chair Yoga",
        tagline: "Supported and safe",
        description: "Seated and standing-with-support practice to keep joints mobile, improve balance and stay independent.",
        level: "Gentle",
        duration: "45 min",
        intensity: 1,
        image: { src: "/images/class-chair.jpg", alt: "Older adults stretching on chairs" },
        tags: ["Mobility", "Balance", "Independence"],
      },
      {
        slug: "flexibility",
        name: "Flexibility & Mobility",
        tagline: "Open up, gently",
        description: "Longer holds and joint-friendly mobility work to release tight hips, hamstrings, shoulders and back.",
        level: "All levels",
        duration: "75 min",
        intensity: 1,
        image: { src: "/images/class-flexibility.jpg", alt: "Student easing into a seated forward fold" },
        tags: ["Hips", "Hamstrings", "Back care"],
      },
    ] as YogaClass[],
  },

  formats: {
    eyebrow: "Ways to practise",
    title: "Together online, or *just for you.*",
    tabs: [
      {
        id: "group",
        label: "Online Group Yoga",
        title: "Live classes, small enough to feel seen",
        text: "Join from your living room with cameras optional. Teachers watch, cue and offer variations in real time — and every class is recorded for 7 days.",
        points: ["Live via Zoom, 20+ classes a week", "Never more than 12 students", "Recordings available for 7 days", "Flexible monthly membership"],
        price: "From $59 / month",
        cta: { label: "Start a free trial class", href: "/contact?topic=trial" } as Cta,
        image: { src: "/images/class-vinyasa.jpg", alt: "Student following a live online yoga class on a laptop" } as ImageRef,
      },
      {
        id: "private",
        label: "1-to-1 Yoga",
        title: "A practice designed entirely around you",
        text: "Private sessions online or at home, built around your goals, history and schedule — ideal after injury, during pregnancy, or when you want to progress faster.",
        points: ["Personal assessment & goal setting", "Sequences tailored to injuries or conditions", "Online or in-home sessions", "Take-home practice plan after each session"],
        price: "From $45 / session",
        cta: { label: "Book a 1-to-1 consultation", href: "/contact?topic=private" } as Cta,
        image: { src: "/images/class-hatha.jpg", alt: "Teacher guiding a private yoga session" } as ImageRef,
      },
    ],
  },

  finder: {
    eyebrow: "Which class is right for me?",
    title: "Three quick questions, *one gentle answer.*",
    questions: [
      {
        id: "experience",
        question: "How familiar are you with yoga?",
        options: [
          { id: "new", label: "Completely new" },
          { id: "some", label: "I've tried a few classes" },
          { id: "regular", label: "I practise regularly" },
        ],
      },
      {
        id: "goal",
        question: "What would you most like to feel?",
        options: [
          { id: "calm", label: "Calmer & less stressed" },
          { id: "strong", label: "Stronger & more energised" },
          { id: "flexible", label: "Looser & more mobile" },
          { id: "balanced", label: "Hormonally balanced" },
        ],
      },
      {
        id: "pace",
        question: "Which pace suits you today?",
        options: [
          { id: "gentle", label: "Slow & gentle" },
          { id: "steady", label: "Steady & flowing" },
          { id: "dynamic", label: "Dynamic & sweaty" },
        ],
      },
    ],
    reasons: {
      beginner: "A patient, step-by-step start that builds confidence and safe foundations before anything else.",
      hatha: "Slow, held postures and steady breathing — the kindest way to calm a busy nervous system.",
      vinyasa: "Breath-linked movement that leaves you energised yet clear-headed.",
      power: "Strength, stamina and heat — with the breath keeping you grounded.",
      flexibility: "Longer, joint-friendly holds that gently release the places you feel tight.",
      women: "A cycle-aware practice designed to support hormonal balance and ease.",
      chair: "Supported movement that keeps joints mobile and balance steady.",
      kids: "Playful movement and breathing games for young ones.",
    } as Record<string, string>,
    resultTitle: "We'd suggest starting with",
    resultCta: { label: "Book this class", href: "/contact?topic=trial" } as Cta,
    resetLabel: "Start again",
  },

  schedule: {
    eyebrow: "Weekly schedule",
    title: "This week on the *mat.*",
    note: "All times shown in studio local time. Online classes open 10 minutes early.",
    days: [
      { day: "Monday", sessions: [
        { time: "6:30 am", name: "Hatha Yoga", teacher: "Asha", format: "Online" },
        { time: "12:15 pm", name: "Flexibility & Mobility", teacher: "Leena", format: "Online" },
        { time: "6:30 pm", name: "Vinyasa Flow", teacher: "Kiran", format: "Studio + Online" },
      ] },
      { day: "Tuesday", sessions: [
        { time: "7:00 am", name: "Power Yoga", teacher: "Kiran", format: "Online" },
        { time: "10:30 am", name: "Senior & Chair Yoga", teacher: "Asha", format: "Studio" },
        { time: "7:00 pm", name: "Yoga for Women", teacher: "Leena", format: "Online" },
      ] },
      { day: "Wednesday", sessions: [
        { time: "6:30 am", name: "Vinyasa Flow", teacher: "Kiran", format: "Online" },
        { time: "5:00 pm", name: "Kids Yoga", teacher: "Mira", format: "Studio" },
        { time: "7:00 pm", name: "Beginner Yoga", teacher: "Asha", format: "Studio + Online" },
      ] },
      { day: "Thursday", sessions: [
        { time: "7:00 am", name: "Hatha Yoga", teacher: "Leena", format: "Online" },
        { time: "10:30 am", name: "Senior & Chair Yoga", teacher: "Asha", format: "Studio + Online" },
        { time: "6:30 pm", name: "Power Yoga", teacher: "Kiran", format: "Online" },
      ] },
      { day: "Friday", sessions: [
        { time: "6:30 am", name: "Flexibility & Mobility", teacher: "Leena", format: "Online" },
        { time: "6:00 pm", name: "Vinyasa Flow", teacher: "Kiran", format: "Studio + Online" },
      ] },
      { day: "Weekend", sessions: [
        { time: "Sat 8:00 am", name: "Beginner Yoga", teacher: "Asha", format: "Studio" },
        { time: "Sat 9:30 am", name: "Kids Yoga", teacher: "Mira", format: "Studio" },
        { time: "Sun 8:30 am", name: "Slow Hatha & Yoga Nidra", teacher: "Leena", format: "Online" },
      ] },
    ],
  },

  faq: {
    title: "Yoga questions, *answered.*",
    items: [
      { question: "I'm not flexible at all. Can I still join?", answer: "Absolutely — flexibility is a result of yoga, not a requirement. Our Beginner and Hatha classes offer variations and props for every posture, and teachers will never push you beyond what feels safe." },
      { question: "What do I need for an online class?", answer: "A mat (or a rug), a quiet corner with a little space around you, and a laptop or tablet. Blocks and a strap are helpful; cushions and books work beautifully as substitutes." },
      { question: "Do I need to have my camera on?", answer: "It's optional. With the camera on, your teacher can offer personal cues and adjustments; with it off, you'll still receive clear verbal guidance." },
      { question: "I have an injury or a health condition. Is yoga safe for me?", answer: "Let us know before your first class and we'll suggest suitable classes or 1-to-1 sessions. Please check with your doctor if you're recovering from surgery, pregnant, or managing a medical condition." },
      { question: "Can I try a class before committing?", answer: "Yes. Your first online group class is free, and there are no long contracts — memberships are month to month." },
    ] as Faq[],
  },

  cta: {
    eyebrow: "Ready when you are",
    title: "Your first class is *on us.*",
    text: "Try any online group class free — or book a 1-to-1 consultation and we'll design a practice around you.",
    primary: { label: "Book a free trial class", href: "/contact?topic=trial" } as Cta,
    secondary: { label: "Get your personalized wellness plan", href: "/nutrition#get-your-plan" } as Cta,
  },
};
