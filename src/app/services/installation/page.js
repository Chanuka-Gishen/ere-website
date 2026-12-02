import ServiceDetail from "@/components/services/detail/ServiceDetail";
import JsonLd from "@/components/seo/JsonLd";

import { installationData } from "@/data/service-details/installation";

import { createMetadata, absoluteUrl } from "@/lib/seo";

import { createServiceSchema, serviceAreaSchema } from "@/lib/schema";

export const metadata = createMetadata({
  title: installationData.seo.title,

  description: installationData.seo.description,

  path: installationData.path,

  image: installationData.hero.image,
});

const serviceSchema = {
  ...createServiceSchema({
    name: installationData.name,

    description: installationData.seo.description,

    path: installationData.path,
  }),

  serviceType: "Air Conditioner Installation",

  image: absoluteUrl(installationData.hero.image),

  audience: {
    "@type": "Audience",

    audienceType: "Residential and commercial customers",
  },

  areaServed: serviceAreaSchema,
};

const webpageSchema = {
  "@context": "https://schema.org",

  "@type": "WebPage",

  "@id": absoluteUrl(`${installationData.path}#webpage`),

  url: absoluteUrl(installationData.path),

  name: installationData.seo.title,

  description: installationData.seo.description,

  inLanguage: "en-LK",

  isPartOf: {
    "@id": absoluteUrl("/#website"),
  },

  mainEntity: {
    "@id": absoluteUrl(`${installationData.path}#service`),
  },

  primaryImageOfPage: {
    "@type": "ImageObject",

    url: absoluteUrl(installationData.hero.image),
  },
};

export default function InstallationPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />

      <JsonLd data={webpageSchema} />

      <ServiceDetail data={installationData} />
    </>
  );
}
