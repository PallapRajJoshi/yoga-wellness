import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { MotionConfig } from "motion/react";
import { site } from "@/data/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HideOnAdmin } from "@/components/layout/HideOnAdmin";
import { SkipLink } from "@/components/layout/SkipLink";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default: `Yoga Classes Online & in India | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  icons: { icon: "/favicon.ico", apple: "/images/logo.svg" },
  openGraph: { siteName: site.name, type: "website", locale: "en_IN", images: [site.ogImage] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#E8F0E4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <HideOnAdmin>
          <div className="scroll-progress" aria-hidden />
        </HideOnAdmin>
        {/* Without JavaScript, show everything that would otherwise animate in. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <SkipLink />
        <MotionConfig reducedMotion="user">
          <HideOnAdmin>
            <Header />
          </HideOnAdmin>
          <main id="main" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
        </MotionConfig>
        <HideOnAdmin>
          <Footer />
          <WhatsAppFloat />
        </HideOnAdmin>
      </body>
    </html>
  );
}
