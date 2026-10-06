import type { Cta, Faq, IconName, ImageRef, Testimonial } from "./types";

export const seniors = {
  seo: {
    title: "Senior Yoga, Chair Yoga & Active Ageing",
    description:
      "Gentle senior yoga, chair yoga, mobility, memory and music sessions for older adults — with clear guidance and reassurance for families. Book a free introductory session.",
  },

  hero: {
    eyebrow: "Senior & elderly wellness — our specialty",
    title: "Stay *steady,* stay *connected,* stay you.",
    text: "Gentle, joyful sessions for older adults — with patient teachers, plenty of support and a warm welcome. And for families: the reassurance that someone you love is safe, active and cared for.",
    audiences: [
      { label: "For you", text: "Move comfortably, sleep better and enjoy good company." },
      { label: "For your family", text: "Peace of mind, regular updates and a team you can call." },
    ],
    primary: { label: "Book a Free Introductory Session", href: "#book" } as Cta,
    phoneLabel: "Prefer to talk? Call us",
    image: { src: "/images/seniors-hero.jpg", alt: "Smiling older woman stretching her arms gently while seated on a chair" } as ImageRef,
  },

  programs: {
    eyebrow: "Our programs",
    title: "Gentle programs, *designed* for later life.",
    description: "Every session can be done seated or with support. Teachers are trained in senior wellness and adapt each movement to the person in front of them.",
    items: [
      { title: "Senior Yoga", text: "Slow, supported yoga to ease stiffness and improve posture and breathing.", icon: "flower" },
      { title: "Chair Yoga", text: "Every posture done seated or holding a chair — safe, comfortable and effective.", icon: "armchair" },
      { title: "Gentle Movement", text: "Easy, rhythmic movement to keep the body warm, loose and confident.", icon: "waves" },
      { title: "Mobility", text: "Joint-friendly exercises for hips, knees, shoulders and hands.", icon: "footprints" },
      { title: "Memory Activities", text: "Friendly games, storytelling and recall exercises that keep the mind active.", icon: "book" },
      { title: "Cognitive Activities", text: "Puzzles, patterns and problem-solving at a comfortable pace.", icon: "puzzle" },
      { title: "Music & Movement", text: "Familiar songs and gentle rhythm — movement that feels like joy.", icon: "music" },
      { title: "Dementia-support Activities", text: "Calm, structured, sensory sessions led with patience and dignity.", icon: "handHeart" },
      { title: "Active Ageing", text: "Balance, strength and social time to help stay independent for longer.", icon: "sun" },
    ] as { title: string; text: string; icon: IconName }[],
  },

  families: {
    eyebrow: "For families",
    title: "Caring for a parent? *We're with you.*",
    text: "Choosing support for someone you love is a big decision. Here's exactly how we work, so you can feel confident.",
    image: { src: "/images/seniors-families.jpg", alt: "Adult daughter and her father laughing together after a session" } as ImageRef,
    blocks: [
      {
        title: "Family guidance",
        icon: "users" as IconName,
        points: ["A free call to talk through your loved one's needs", "Simple monthly updates on progress and mood", "Tips for gentle movement at home between sessions"],
      },
      {
        title: "How sessions work",
        icon: "calendar" as IconName,
        points: ["Small groups of 6–8, or private sessions at home", "Online sessions with large, clear video and audio", "45 minutes, at the same friendly time each week"],
      },
      {
        title: "Safety & care approach",
        icon: "shield" as IconName,
        points: ["Teachers trained in senior wellness and first aid", "Health questionnaire and gentle assessment before starting", "Chairs, rails and support always within reach"],
      },
    ],
  },

  day: {
    eyebrow: "A day with us",
    title: "What a *typical* session looks like.",
    items: [
      { time: "10:15", title: "A warm welcome", text: "Tea, a chat and a quick check on how everyone is feeling today." },
      { time: "10:30", title: "Gentle warm-up", text: "Seated breathing and easy movements for neck, shoulders and hands." },
      { time: "10:45", title: "Chair yoga & balance", text: "Supported postures and balance practice, always with a chair close by." },
      { time: "11:05", title: "Music & memory", text: "A favourite song, a little movement and a friendly memory game." },
      { time: "11:20", title: "Relaxation", text: "A short guided rest to leave feeling calm and refreshed." },
      { time: "11:30", title: "Time together", text: "Conversation and a light snack before heading home." },
    ],
  },

  testimonials: {
    eyebrow: "From families",
    title: "Words from *our families.*",
    items: [
      { quote: "Mum used to stay inside all week. Now Tuesday mornings are the highlight — she's steadier on her feet and she's made real friends.", name: "Neha G.", detail: "Daughter of a member, 79" },
      { quote: "The teachers are so patient with Dad's memory. They always greet him by name and he comes home smiling.", name: "Vikram S.", detail: "Son of a member, 84" },
      { quote: "I was nervous about my knees. Doing everything on a chair made it possible, and now I can garden again.", name: "Kamala R.", detail: "Member, 72" },
    ] as Testimonial[],
  },

  book: {
    eyebrow: "Free introductory session",
    title: "Come and see — the *first* session is free.",
    text: "Tell us a little about who the session is for and the best time to call. We'll ring back within one working day.",
    whoOptions: ["For myself", "For my parent", "For a relative or friend", "For a care home"],
    timeOptions: ["Morning", "Afternoon", "Evening"],
    submit: "Book a Free Introductory Session",
    success: "Thank you. We'll call you within one working day to arrange your free session.",
    reassurance: ["No obligation", "No fitness needed", "Carers welcome to join"],
  },

  faq: {
    title: "Questions from *seniors & families.*",
    items: [
      { question: "Do I need to be able to get down on the floor?", answer: "Not at all. Everything can be done seated in a chair or standing with a chair for support." },
      { question: "Is it safe with arthritis, a hip replacement or heart condition?", answer: "We adapt every movement and ask a few health questions before starting. Please check with your doctor first, and tell your teacher about any conditions." },
      { question: "Can family members or carers join?", answer: "Yes — carers and family are always welcome, and it's a lovely activity to share." },
      { question: "Do you visit care homes or offer sessions at home?", answer: "Yes. We run regular group sessions in care homes and private sessions at home in our local area." },
    ] as Faq[],
  },

  cta: {
    eyebrow: "We'd love to meet you",
    title: "Your *first* session is on us.",
    text: "No fitness needed, no pressure — just a warm welcome.",
    primary: { label: "Book a Free Introductory Session", href: "#book" } as Cta,
  },
};
