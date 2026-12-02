import ContactHero from "@/components/contact/ContactHero";

import {
  ContactMethods,
  ServiceEnquiries,
  ContactLocation,
  ContactServiceAreas,
} from "@/components/contact/ContactContent";

import ContactBanner from "@/components/ui/ContactBanner";
import JsonLd from "@/components/seo/JsonLd";

import { createMetadata, absoluteUrl } from "@/lib/seo";

import { BUSINESS_ID } from "@/lib/schema";
import { business } from "@/constants/business";

const pagePath = "/contact";

const pageTitle = "Contact Us - AC Services Sri Lanka";

const pageDescription =
  "Contact EREngineers for AC servicing, installation, repairs, relocation and rentals in Sri Lanka. Call, WhatsApp or email our team in Moratuwa.";

export const metadata = createMetadata({
  title: pageTitle,

  description: pageDescription,

  path: pagePath,
});

const contactPageSchema = {
  "@context": "https://schema.org",

  "@type": "ContactPage",

  "@id": absoluteUrl(`${pagePath}#webpage`),

  url: absoluteUrl(pagePath),

  name: pageTitle,

  description: pageDescription,

  inLanguage: "en-LK",

  isPartOf: {
    "@id": absoluteUrl("/#website"),
  },

  about: {
    "@id": BUSINESS_ID,
  },

  mainEntity: {
    "@id": BUSINESS_ID,
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageSchema} />

      <ContactHero />

      <ContactMethods />

      <ServiceEnquiries />

      <ContactLocation />

      <ContactServiceAreas />

      <ContactBanner
        title="Your comfort is our priority."
        description={`Providing professional air conditioning solutions since ${business.foundedYear}. Speak directly with our team about your residential, commercial or temporary cooling requirements.`}
        message="Hello EREngineers, I would like to discuss my air conditioning requirements."
      />
    </>
  );
}
