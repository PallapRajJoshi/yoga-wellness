import type { ImageAsset } from "@/types";

/**
 * "Watch" section on the home page: short vertical clips shown in phone frames.
 *
 * Files live in public/videos/ (clip + poster frame with the same name). Clips are silent
 * (the audio track was removed, since the original music is not known to be licensed for a
 * website) and 576x1024, which is what the originals were. To add a clip: compress it
 * (H.264, about 1 to 4 MB, no audio), add a poster frame, then add an entry below.
 *
 * Only add footage of people who have agreed, in writing, to appear on the website.
 */
export interface Reel {
  id: string;
  src: string;
  poster: ImageAsset;
  title: string;
  text: string;
  /** Shown to visitors, for example "0:47". */
  length: string;
}

export const reelsSection = {
  eyebrow: "Watch",
  title: "A few quiet minutes with Jayanti",
  text: "Short clips from the mat, the lakeside and the riverbank. Let them roll, or tap any clip to pause.",
  follow: {
    label: "Follow on Instagram",
    href: "https://www.instagram.com/jayanti_the_yogini/",
  },
  book: { label: "Book a free consultation", href: "/consultation" },
};

export const reels: Reel[] = [
  {
    id: "inner-stillness",
    src: "/videos/reel-inner-stillness.mp4",
    poster: {
      src: "/videos/reel-inner-stillness.jpg",
      alt: "Jayanti kneeling on a blue mat in a sunlit yard with her eyes closed and her hands pressed together",
    },
    title: "The art of inner stillness",
    text: "A slow outdoor flow among the marigolds, with the mountains behind.",
    length: "0:47",
  },
  {
    id: "stay-consistent",
    src: "/videos/reel-stay-consistent.mp4",
    poster: {
      src: "/videos/reel-stay-consistent.jpg",
      alt: "Jayanti in profile beside a still lake, under strings of colourful prayer flags",
    },
    title: "Stay consistent",
    text: "A short reminder from the lakeside.",
    length: "0:09",
  },
  {
    id: "riverside-walk",
    src: "/videos/reel-riverside-walk.mp4",
    poster: {
      src: "/videos/reel-riverside-walk.jpg",
      alt: "Jayanti smiling in a red scarf on a wide riverbank with misty hills behind her",
    },
    title: "A walk by the river",
    text: "Sunlight, hills and a quiet moment.",
    length: "0:34",
  },
];
