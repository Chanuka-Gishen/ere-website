import ServiceDetail from "@/components/services/detail/ServiceDetail";
import JsonLd from "@/components/seo/JsonLd";

import { repairData } from "@/data/service-details/repair";

import { createMetadata, absoluteUrl } from "@/lib/seo";

import { createServiceSchema, serviceAreaSchema } from "@/lib/schema";

export const metadata = createMetadata({
  title: repairData.seo.title,

  description: repairData.seo.description,

  path: repairData.path,

  image: repairData.hero.image,
});

const serviceSchema = {
  ...createServiceSchema({
    name: repairData.name,

    description: repairData.seo.description,

    path: repairData.path,
  }),

  serviceType: "Air Conditioner Repair and Diagnostics",

  image: absoluteUrl(repairData.hero.image),

  audience: {
    "@type": "Audience",

    audienceType: "Residential and commercial customers",
  },

  areaServed: serviceAreaSchema,
};

const webpageSchema = {
  "@context": "https://schema.org",

  "@type": "WebPage",

  "@id": absoluteUrl(`${repairData.path}#webpage`),

  url: absoluteUrl(repairData.path),

  name: repairData.seo.title,

  description: repairData.seo.description,

  inLanguage: "en-LK",

  isPartOf: {
    "@id": absoluteUrl("/#website"),
  },

  mainEntity: {
    "@id": absoluteUrl(`${repairData.path}#service`),
  },

  primaryImageOfPage: {
    "@type": "ImageObject",

    url: absoluteUrl(repairData.hero.image),
  },
};

export default function RepairPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />

      <JsonLd data={webpageSchema} />

      <ServiceDetail data={repairData} />
    </>
  );
}
