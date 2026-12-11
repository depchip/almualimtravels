import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";

import { FloatingActions } from "@/components/floating-actions";
import { Footer } from "@/components/footer";
import { JourneyNav } from "@/components/journey-nav";
import { JourneyShell } from "@/components/journey-shell";
import { PromoPopup } from "@/components/promo-popup";
import { SiteChrome } from "@/components/site-chrome";
import { buildMetadata, organizationSchema, personSchema } from "@/lib/seo";

import "./globals.css";
import "./journey.css";
import "./brand-theme.css";
import "./journey-motion.css";

const displayFont = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  variable: "--font-display",
  weight: "500 700",
  display: "swap",
});

const bodyFont = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-body",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Hajj & Umrah Packages from Pakistan | Al Muallim Travels",
    description:
      "Al Muallim Travels: Umrah and Hajj packages from Pakistan with hotels near Haram, visa, flights and guided support. Get a free quote.",
  }),
  verification: {
    google: "GCY4f7-Md6iXani0ofQhjwcrnQlCwc4iH-bKpjeWOeo",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <JourneyShell>
          <SiteChrome>
            <JourneyNav />
          </SiteChrome>
          <main className="min-h-screen pb-24 md:pb-0">{children}</main>
          <SiteChrome>
            <Footer />
            <FloatingActions />
            <SiteChrome hideOnHome>
              <PromoPopup />
            </SiteChrome>
          </SiteChrome>
        </JourneyShell>
        {/* AI chatbot (bottom-left). Mobile offset and admin hiding live in globals.css. */}
        <Script
          src="https://al-muallim-travels-chatbot.vercel.app/widget.js"
          data-slug="al-muallim-travels"
          data-api-url="https://al-muallim-travels-api.onrender.com"
          data-position="left"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
