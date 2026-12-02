import ServiceDetail from "@/components/services/detail/ServiceDetail";
import JsonLd from "@/components/seo/JsonLd";

import { maintenanceData } from "@/data/service-details/maintenance";

import { createMetadata, absoluteUrl } from "@/lib/seo";

import { createServiceSchema, serviceAreaSchema } from "@/lib/schema";

export const metadata = createMetadata({
  title: maintenanceData.seo.title,

  description: maintenanceData.seo.description,

  path: maintenanceData.path,

  image: maintenanceData.hero.image,
});

const serviceSchema = {
  ...createServiceSchema({
    name: maintenanceData.name,

    description: maintenanceData.seo.description,

    path: maintenanceData.path,
  }),

  serviceType: "Air Conditioner Servicing and Maintenance",

  image: absoluteUrl(maintenanceData.hero.image),

  audience: {
    "@type": "Audience",

    audienceType: "Residential and commercial customers",
  },

  areaServed: serviceAreaSchema,

  hasOfferCatalog: {
    "@type": "OfferCatalog",

    name: "AC Servicing and Maintenance Solutions",

    itemListElement: maintenanceData.categories.items.map((item) => ({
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

  "@id": absoluteUrl(`${maintenanceData.path}#webpage`),

  url: absoluteUrl(maintenanceData.path),

  name: maintenanceData.seo.title,

  description: maintenanceData.seo.description,

  inLanguage: "en-LK",

  isPartOf: {
    "@id": absoluteUrl("/#website"),
  },

  mainEntity: {
    "@id": absoluteUrl(`${maintenanceData.path}#service`),
  },

  primaryImageOfPage: {
    "@type": "ImageObject",

    url: absoluteUrl(maintenanceData.hero.image),
  },
};

export default function MaintenancePage() {
  return (
    <>
      <JsonLd data={serviceSchema} />

      <JsonLd data={webpageSchema} />

      <ServiceDetail data={maintenanceData} />
    </>
  );
}
