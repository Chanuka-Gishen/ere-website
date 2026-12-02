import PageHero from "@/components/ui/PageHero";
import ContactBanner from "@/components/ui/ContactBanner";
import JsonLd from "@/components/seo/JsonLd";

import {
  RentalCatalogue,
  RentalApplications,
  RentalDurations,
  EventCooling,
  RentalPricing,
  RentalProcess,
  RentalFAQ,
  RentalRelatedServices,
} from "@/components/rental/RentalContent";

import { createMetadata, absoluteUrl } from "@/lib/seo";

import { createServiceSchema, serviceAreaSchema } from "@/lib/schema";

import { rentalOptions } from "@/data/rentals";

const pagePath = "/rental";

const pageImage = "/images/erengineers-ac-rentals-hero-cover.webp";

const pageTitle = "AC Rental Sri Lanka - Portable & Event AC Hire";

const pageDescription =
  "Air conditioner rentals in Sri Lanka for weddings, events, homes and offices. Explore portable AC hire and flexible rental options in Colombo and Moratuwa.";

export const metadata = createMetadata({
  title: pageTitle,

  description: pageDescription,

  path: pagePath,

  image: pageImage,
});

const rentalSchema = {
  ...createServiceSchema({
    name: "Air Conditioner Rentals",

    description: pageDescription,

    path: pagePath,
  }),

  serviceType: "Air Conditioner Rental Services",

  image: absoluteUrl(pageImage),

  audience: {
    "@type": "Audience",

    audienceType: "Residential, commercial and event customers",
  },

  areaServed: serviceAreaSchema,

  hasOfferCatalog: {
    "@type": "OfferCatalog",

    name: "Air Conditioner Rental Options",

    itemListElement: rentalOptions.map((option) => ({
      "@type": "Offer",

      itemOffered: {
        "@type": "Service",

        "@id": absoluteUrl(`${pagePath}#rental-${option.id}`),

        name: option.name,

        description: option.description,

        url: absoluteUrl(`${pagePath}#rental-${option.id}`),
      },
    })),
  },
};

const webpageSchema = {
  "@context": "https://schema.org",

  "@type": "WebPage",

  "@id": absoluteUrl(`${pagePath}#webpage`),

  url: absoluteUrl(pagePath),

  name: pageTitle,

  description: pageDescription,

  inLanguage: "en-LK",

  isPartOf: {
    "@id": absoluteUrl("/#website"),
  },

  mainEntity: {
    "@id": absoluteUrl(`${pagePath}#service`),
  },

  primaryImageOfPage: {
    "@type": "ImageObject",

    url: absoluteUrl(pageImage),
  },
};

export default function RentalPage() {
  return (
    <>
      <JsonLd data={rentalSchema} />

      <JsonLd data={webpageSchema} />

      <PageHero
        eyebrow="Rent. Cool. Relax."
        title="Air Conditioner Rentals"
        highlight="in Sri Lanka."
        description="Flexible portable AC rentals and professional event cooling solutions for weddings, corporate functions, homes and businesses."
        image={pageImage}
        imageAlt="Floor-standing air conditioning units inside an event venue"
        breadcrumbs={[
          {
            name: "AC Rentals",
            path: "/rental",
          },
        ]}
        whatsappMessage="Hello EREngineers, I would like to inquire about air conditioner rental availability, equipment options and pricing."
        buttonText="Check Availability"
      />

      <RentalCatalogue />

      <RentalApplications />

      <RentalDurations />

      <EventCooling />

      <RentalPricing />

      <RentalProcess />

      <RentalFAQ />

      <RentalRelatedServices />

      <ContactBanner
        title="Let's keep your space comfortably cool."
        description="Tell us your location, rental dates and cooling requirements. Our team can help you explore suitable rental equipment and arrangements."
        message="Hello EREngineers, I would like to arrange an air conditioner rental. Please provide further information."
      />
    </>
  );
}
