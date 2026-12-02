import { Inter } from "next/font/google";

import "./globals.css";

import Header from "@/components/layout/Header";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import JsonLd from "@/components/seo/JsonLd";

import { business } from "@/constants/business";

import {
  SITE_URL,
  SITE_INDEXABLE,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  absoluteUrl,
} from "@/lib/seo";

import { businessSchema, websiteSchema } from "@/lib/schema";
import Footer from "@/components/layout/Footer";
import Analytics from "@/components/analytics/Analytics";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { Suspense } from "react";
import { GLOBAL_KEYWORDS } from "@/constants/keywords";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${business.name}`,
  },

  description: business.description,

  applicationName: business.name,

  creator: business.name,

  publisher: business.name,

  keywords: GLOBAL_KEYWORDS,

  robots: {
    index: SITE_INDEXABLE,
    follow: true,

    googleBot: {
      index: SITE_INDEXABLE,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  manifest: "/site.webmanifest",

  icons: {
    icon: [
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],

    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: DEFAULT_TITLE,

    description: business.description,

    url: SITE_URL,

    siteName: business.name,

    locale: "en_LK",

    type: "website",

    images: [
      {
        url: absoluteUrl(DEFAULT_OG_IMAGE),

        width: 1200,

        height: 630,

        alt: "EREngineers – Professional Air Conditioning Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: DEFAULT_TITLE,

    description: business.description,

    images: [absoluteUrl(DEFAULT_OG_IMAGE)],
  },

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },

  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-LK">
      <body
        className={`${inter.variable}
        flex min-h-screen flex-col
        font-sans antialiased`}
      >
        <JsonLd data={businessSchema} />
        <JsonLd data={websiteSchema} />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only
          focus:fixed focus:top-2 focus:left-2
          focus:z-[100] focus:rounded-lg
          focus:bg-primary focus:px-5
          focus:py-3 focus:text-white"
        >
          Skip to main content
        </a>

        <Suspense fallback={null}>
          <ScrollToTop />
        </Suspense>

        <Header />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />

        <WhatsAppButton />

        <Analytics />
      </body>
    </html>
  );
}
