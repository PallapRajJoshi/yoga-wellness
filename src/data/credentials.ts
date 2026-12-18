import type { ImageAsset } from "@/types";

/**
 * Jayanti's certificates, shown as a gallery with a full-size viewer.
 *
 * REAL: every entry is a certificate she supplied. The images in /public/images/certificates are
 * optimised copies of the originals. The relative's name on the Yog Utsav certificate is covered.
 * Keep the wording close to what each certificate says, and do not add titles it does not give her.
 */
export interface Credential {
  id: string;
  /** "recent" certificates are shown in the first row, "early" ones in the second. */
  era: "recent" | "early";
  /** A course or certification she completed, or an honour/event she was recognised for. */
  kind: "certification" | "recognition";
  title: string;
  issuer: string;
  period: string;
  image: ImageAsset;
  /** Pixel size of the image file, so the layout does not jump while it loads. */
  width: number;
  height: number;
}

export const credentials: Credential[] = [
  {
    id: "ycb",
    era: "recent",
    kind: "certification",
    title: "Yoga Wellness Instructor",
    issuer: "Yoga Certification Board, Ministry of AYUSH scheme",
    period: "Valid 2025 to 2029",
    image: {
      src: "/images/certificates/ycb-yoga-wellness-instructor.jpg",
      alt: "Certificate from the Yoga Certification Board, under the Ministry of AYUSH certification scheme for yoga professionals, certifying Jayanti Joshi as a Yoga Wellness Instructor, valid from January 2025 to December 2029",
    },
    width: 1377,
    height: 1900,
  },
  {
    id: "yoga-300",
    era: "recent",
    kind: "certification",
    title: "300-Hour Diploma in Yoga Teacher Training",
    issuer: "Arogya Yogshala, India",
    period: "2024 to 2025",
    image: {
      src: "/images/certificates/arogya-300-hour-diploma.jpg",
      alt: "Certificate of completion from Arogya Yogshala, India, for the Yoga Alliance USA 300 Hours Diploma in Yoga Teacher Training, December 2024 to January 2025",
    },
    width: 1343,
    height: 1900,
  },
  {
    id: "diet-nutrition",
    era: "recent",
    kind: "certification",
    title: "Diet & Nutrition Certification",
    issuer: "Arogya Yogshala, India",
    period: "2026, with honors",
    image: {
      src: "/images/certificates/arogya-diet-nutrition.jpg",
      alt: "Arogya Yogshala certificate for the certification course in Diet and Nutrition, achieved with honors in August 2026",
    },
    width: 1800,
    height: 1273,
  },
  {
    id: "face-yoga",
    era: "recent",
    kind: "certification",
    title: "Face Yoga Teacher Training",
    issuer: "Arogya Yogshala, India",
    period: "2025",
    image: {
      src: "/images/certificates/arogya-face-yoga.jpg",
      alt: "Arogya Yogshala certificate of appreciation for the successful completion of Face Yoga Teacher Training, February 2025",
    },
    width: 792,
    height: 612,
  },
  {
    id: "yogaguru-training",
    era: "early",
    kind: "certification",
    title: "Yoga Teachers Training",
    issuer: "The Yogaguru Institute",
    period: "2016 to 2017",
    image: {
      src: "/images/certificates/yogaguru-teacher-training.jpg",
      alt: "The Yogaguru Institute certificate for completing Yoga Teachers Training from 2016 to 2017, covering philosophy and science of yoga, asana, pranayama, meditation, anatomy and teaching methodology",
    },
    width: 1312,
    height: 1900,
  },
  {
    id: "yogaguru-exam",
    era: "early",
    kind: "recognition",
    title: "Third position, teacher training examination",
    issuer: "The Yogaguru Institute",
    period: "2017",
    image: {
      src: "/images/certificates/yogaguru-exam-third-position.jpg",
      alt: "The Yogaguru Institute certificate awarded to Jayanti Joshi for securing third position in the Yoga Teacher Training Examination held in 2017",
    },
    width: 1280,
    height: 1900,
  },
  {
    id: "idy-2018",
    era: "early",
    kind: "recognition",
    title: "International Day of Yoga 2018",
    issuer: "Surya Foundation and International Naturopathy Organisation",
    period: "21 June 2018",
    image: {
      src: "/images/certificates/ino-international-day-of-yoga-2018.jpg",
      alt: "Certificate of appreciation for conducting International Day of Yoga 2018 in Noida, organised by Surya Foundation and the International Naturopathy Organisation",
    },
    width: 1800,
    height: 1263,
  },
  {
    id: "yog-utsav-2018",
    era: "early",
    kind: "recognition",
    title: "Yog Utsav 2018",
    issuer: "The Yogaguru Institute",
    period: "9 December 2018",
    image: {
      src: "/images/certificates/yogaguru-yog-utsav-2018.jpg",
      alt: "The Yogaguru Institute certificate of appreciation for special contribution, co-operation and performance in organising Yog Utsav 2018 in Noida",
    },
    width: 1252,
    height: 1900,
  },
];

export const credentialsCopy = {
  eyebrow: "Trained and certified",
  title: "See the certificates for yourself",
  text: "Everything listed on this site comes from a certificate. Tap any one to read it in full.",
  rows: {
    recent: {
      title: "Recent certifications",
      text: "Study and certification from 2024 to 2026.",
    },
    early: {
      title: "Where it began",
      text: "Teacher training and recognition from 2016 to 2018.",
    },
  },
};
