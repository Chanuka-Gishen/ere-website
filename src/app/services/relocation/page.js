import ServiceDetail from "@/components/services/detail/ServiceDetail";
import JsonLd from "@/components/seo/JsonLd";

import { relocationData } from "@/data/service-details/relocation";

import { createMetadata, absoluteUrl } from "@/lib/seo";

import { createServiceSchema, serviceAreaSchema } from "@/lib/schema";

export const metadata = createMetadata({
  title: relocationData.seo.title,

  description: relocationData.seo.description,

  path: relocationData.path,

  image: relocationData.hero.image,
});

const serviceSchema = {
  ...createServiceSchema({
    name: relocationData.name,

    description: relocationData.seo.description,

    path: relocationData.path,
  }),

  serviceType: "Air Conditioner Removal, Relocation and Reinstallation",

  image: absoluteUrl(relocationData.hero.image),

  audience: {
    "@type": "Audience",

    audienceType: "Residential and commercial customers",
  },

  areaServed: serviceAreaSchema,

  hasOfferCatalog: {
    "@type": "OfferCatalog",

    name: "Air Conditioner Relocation Services",

    itemListElement: relocationData.categories.items.map((item) => ({
      "@type": "Offer",

      itemOffered: {
        "@type": "Service",

        name: item.title,

        description: item.description,
      },
    })),
  },
};

const webpageSchema = {
  "@context": "https://schema.org",

  "@type": "WebPage",

  "@id": absoluteUrl(`${relocationData.path}#webpage`),

  url: absoluteUrl(relocationData.path),

  name: relocationData.seo.title,

  description: relocationData.seo.description,

  inLanguage: "en-LK",

  isPartOf: {
    "@id": absoluteUrl("/#website"),
  },

  mainEntity: {
    "@id": absoluteUrl(`${relocationData.path}#service`),
  },

  primaryImageOfPage: {
    "@type": "ImageObject",

    url: absoluteUrl(relocationData.hero.image),
  },
};

export default function RelocationPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />

      <JsonLd data={webpageSchema} />

      <ServiceDetail data={relocationData} />
    </>
  );
}
