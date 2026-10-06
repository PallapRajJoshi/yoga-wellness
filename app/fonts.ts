import localFont from "next/font/local";

/**
 * Self-hosted via next/font (no runtime request to Google, no layout shift).
 * Cormorant Garamond for headings, DM Sans for body.
 */
export const serif = localFont({
  src: [
    { path: "./fonts/CormorantGaramond.woff2", style: "normal", weight: "300 700" },
    { path: "./fonts/CormorantGaramond-Italic.woff2", style: "italic", weight: "300 700" },
  ],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const sans = localFont({
  src: [{ path: "./fonts/DMSans.woff2", style: "normal", weight: "100 1000" }],
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
});
