import "@/styles/globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { serif, sans } from "./fonts";
import { site } from "@/data/site";
import { businessJsonLd } from "@/lib/seo";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { GrainOverlay } from "@/components/animations/GrainOverlay";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — Yoga, Nutrition, Meditation & Senior Wellness`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "yoga classes",
    "online yoga",
    "personalized nutrition plan",
    "PCOS wellness",
    "meditation",
    "chair yoga for seniors",
    "wellness retreats",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: site.url,
    title: site.name,
    description: site.description,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: [site.ogImage] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FAF6EF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {/* Without JS, show everything that would otherwise wait for a scroll reveal. */}
        <noscript>
          <style>{`[data-reveal],[data-reveal] *{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd data={businessJsonLd()} />
        <SmoothScrollProvider>
          <Navbar />
          {/* Content sits above the sticky footer so the footer is revealed from behind it */}
          <div className="relative z-10 rounded-b-[2.5rem] bg-cream shadow-[0_30px_60px_-30px_rgba(20,39,32,0.35)] md:rounded-b-[3.5rem]">
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
          </div>
          <Footer />
        </SmoothScrollProvider>
        <GrainOverlay />
      </body>
    </html>
  );
}
