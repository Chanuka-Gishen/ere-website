import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import RentalSection from "@/components/home/RentalSection";
import AboutSection from "@/components/home/AboutSection";
import ProcessSection from "@/components/home/ProcessSection";
import ServiceAreasSection from "@/components/home/ServiceAreasSection";
import FAQSection from "@/components/home/FAQSection";

import JsonLd from "@/components/seo/JsonLd";

import { createMetadata, absoluteUrl } from "@/lib/seo";
import { BUSINESS_ID } from "@/lib/schema";

import { business } from "@/constants/business";
import { homeServices } from "@/data/home";

export const metadata = createMetadata({
  title: "AC Services Sri Lanka - Installation, Servicing & Repair",

  description:
    "Professional air conditioner servicing, installation, repairs and rentals in Sri Lanka. Contact EREngineers for reliable cooling solutions since 2004.",

  path: "/",
});

const homepageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",

  "@id": absoluteUrl("/#webpage"),

  url: absoluteUrl("/"),

  name: "Air Conditioner Service Sri Lanka",

  description: business.description,

  inLanguage: "en-LK",

  isPartOf: {
    "@id": absoluteUrl("/#website"),
  },

  about: {
    "@id": BUSINESS_ID,
  },

  primaryImageOfPage: {
    "@type": "ImageObject",

    url: absoluteUrl("/images/erengineers-ac-technician-hero.webp"),
  },
};

const serviceCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",

  "@id": absoluteUrl("/#service-catalog"),

  name: "Air Conditioning Services",

  itemListElement: [
    ...homeServices.map((service) => ({
      "@type": "Offer",

      itemOffered: {
        "@type": "Service",

        name: service.title,

        description: service.description,

        url: absoluteUrl(service.href),

        provider: {
          "@id": BUSINESS_ID,
        },
      },
    })),

    {
      "@type": "Offer",

      itemOffered: {
        "@type": "Service",

        name: "Air Conditioner Rentals",

        description:
          "Flexible portable AC and event air conditioning rentals in Sri Lanka.",

        url: absoluteUrl("/rental"),

        provider: {
          "@id": BUSINESS_ID,
        },
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homepageSchema} />
      <JsonLd data={serviceCatalogSchema} />

      <HeroSection />
      <ServicesSection />
      <RentalSection />
      <AboutSection />
      <ProcessSection />
      <ServiceAreasSection />
      <FAQSection />
    </>
  );
}
