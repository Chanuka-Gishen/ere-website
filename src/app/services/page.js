import PageHero from "@/components/ui/PageHero";
import ContactBanner from "@/components/ui/ContactBanner";

import ServiceGrid from "@/components/services/ServiceGrid";
import CustomerTypes from "@/components/services/CustomerTypes";
import ServiceFAQ from "@/components/services/ServiceFAQ";

import ProcessSection from "@/components/home/ProcessSection";

import JsonLd from "@/components/seo/JsonLd";

import { createMetadata, absoluteUrl } from "@/lib/seo";

import { createServiceSchema, BUSINESS_ID } from "@/lib/schema";

import { services } from "@/data/services";

const pageDescription =
  "Professional AC services in Sri Lanka, including air conditioner servicing, installation, repair, relocation and rentals for homes and businesses.";

export const metadata = createMetadata({
  title: "AC Services Sri Lanka - Installation, Repair & Maintenance",

  description: pageDescription,

  path: "/services",

  image: "/images/services/erengineers-services-hero.webp",
});

const serviceSchema = {
  ...createServiceSchema({
    name: "Professional Air Conditioning Services",

    description: pageDescription,

    path: "/services",
  }),

  hasOfferCatalog: {
    "@type": "OfferCatalog",

    name: "Air Conditioning Services",

    itemListElement: services.map((service) => ({
      "@type": "Offer",

      itemOffered: {
        "@type": "Service",

        "@id": `${absoluteUrl(service.href)}#service`,

        name: service.title,

        description: service.description,

        url: absoluteUrl(service.href),

        provider: {
          "@id": BUSINESS_ID,
        },
      },
    })),
  },
};

const webpageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",

  "@id": absoluteUrl("/services#webpage"),

  name: "AC Services in Sri Lanka",

  description: pageDescription,

  url: absoluteUrl("/services"),

  inLanguage: "en-LK",

  isPartOf: {
    "@id": absoluteUrl("/#website"),
  },

  mainEntity: {
    "@id": absoluteUrl("/services#service"),
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={webpageSchema} />

      <PageHero
        eyebrow="Engineered for Better Cooling"
        title="Professional AC Services"
        highlight="in Sri Lanka."
        description="From air conditioner installation and routine servicing to repairs, relocation and flexible rentals, we provide complete cooling solutions for homes and commercial properties."
        image="/images/services/erengineers-services-hero.webp"
        imageAlt="Technician working on a residential wall-mounted air conditioner"
        breadcrumbs={[
          {
            name: "Services",
            path: "/services",
          },
        ]}
        whatsappMessage="Hello, I would like to inquire about your air conditioning services."
        buttonText="Book an AC Service"
      />

      <ServiceGrid />

      <CustomerTypes />

      <ProcessSection />

      <ServiceFAQ />

      <ContactBanner
        title="Need help with your air conditioner?"
        description="Whether you need installation, maintenance, repairs or temporary cooling, speak directly with the EREngineers team to discuss your requirements."
        message="Hello, I would like assistance with my air conditioning requirements."
      />
    </>
  );
}
