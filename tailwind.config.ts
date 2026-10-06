import type { Config } from "tailwindcss";

/**
 * Design tokens for Yoga & Wellness.
 * Text colours that pass WCAG AA on cream: forest-*, sage-700, terra-600/700, gold-600.
 * terra-400 / gold-400 / sage-300 are decorative (fills, borders, blobs), not body text.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    container: { center: true },
    extend: {
      colors: {
        cream: { DEFAULT: "#FAF6EF", 50: "#FDFBF7", 100: "#FAF6EF" },
        sand: { 100: "#F5EEE2", 200: "#EFE6D6", 300: "#E3D5BD", 400: "#D2BE9C", 500: "#B9A27B" },
        sage: {
          50: "#F1F4EF", 100: "#E3EADF", 200: "#C9D6C3", 300: "#A8BBA0", 400: "#8FA88A",
          500: "#6F8C6A", 600: "#587353", 700: "#445A41",
        },
        forest: { DEFAULT: "#1F3A2E", 600: "#3A5A4A", 700: "#2C4A3C", 800: "#24402F", 900: "#1F3A2E", 950: "#142720" },
        terra: {
          100: "#F6E4DA", 200: "#ECC6B2", 300: "#DCA284", 400: "#C77D5C", 500: "#B56645",
          600: "#9A5136", 700: "#7E412B",
        },
        gold: { 100: "#F6EEDB", 200: "#EBDDB9", 300: "#DCC38A", 400: "#C9A45C", 500: "#B38D45", 600: "#8A6A2A" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 8vw, 7.5rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.5rem, 6vw, 5.25rem)", { lineHeight: "1", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(2rem, 4.2vw, 3.75rem)", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
        "display-sm": ["clamp(1.625rem, 3vw, 2.5rem)", { lineHeight: "1.1" }],
      },
      borderRadius: { "4xl": "2rem", "5xl": "2.5rem" },
      boxShadow: {
        soft: "0 2px 6px -2px rgba(31,58,46,0.06), 0 12px 32px -12px rgba(31,58,46,0.14)",
        lift: "0 4px 10px -4px rgba(31,58,46,0.08), 0 30px 60px -20px rgba(31,58,46,0.25)",
        glow: "0 0 0 1px rgba(201,164,92,0.25), 0 20px 50px -20px rgba(201,164,92,0.45)",
      },
      transitionTimingFunction: {
        calm: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(0.86)", opacity: "0.75" },
          "50%": { transform: "scale(1.08)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -14px, 0)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "33%": { transform: "translate3d(8px, -18px, 0) rotate(4deg)" },
          "66%": { transform: "translate3d(-6px, -8px, 0) rotate(-3deg)" },
        },
        pulseSoft: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.65" },
          "50%": { transform: "scale(1.05)", opacity: "1" },
        },
        // Moves an oversized gradient layer (transform only, no background-position repaint)
        gradientShift: {
          "0%, 100%": { transform: "translate3d(0%, 0%, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(-18%, -10%, 0) rotate(8deg)" },
        },
        marquee: {
          from: { transform: "translate3d(0, 0, 0)" },
          to: { transform: "translate3d(-50%, 0, 0)" },
        },
        crossfade: {
          "0%, 100%": { opacity: "0" },
          "50%": { opacity: "1" },
        },
        breatheIn: {
          "0%, 45%": { opacity: "1" },
          "50%, 95%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        breatheOut: {
          "0%, 45%": { opacity: "0" },
          "50%, 95%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        scrollCue: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(200%)" },
        },
      },
      animation: {
        breathe: "breathe 8s ease-in-out infinite",
        "breathe-slow": "breathe 10s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        floatSlow: "floatSlow 12s ease-in-out infinite",
        pulseSoft: "pulseSoft 4s ease-in-out infinite",
        gradientShift: "gradientShift 22s ease-in-out infinite",
        marquee: "marquee var(--marquee-duration, 40s) linear infinite",
        crossfade: "crossfade 10s ease-in-out infinite",
        breatheIn: "breatheIn 10s ease-in-out infinite",
        breatheOut: "breatheOut 10s ease-in-out infinite",
        scrollCue: "scrollCue 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
