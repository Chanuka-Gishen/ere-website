import { business, serviceAreas } from "@/constants/business";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

export const BUSINESS_ID = `${SITE_URL}/#business`;

export const serviceAreaSchema = serviceAreas.map((area) => ({
  "@type": "Place",
  name: area,
  containedInPlace: {
    "@type": "Country",
    name: business.country,
  },
}));

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",

  "@id": BUSINESS_ID,

  name: business.name,
  foundingDate: String(business.foundedYear),
  description: business.description,

  url: SITE_URL,
  logo: absoluteUrl(business.logo),

  telephone: business.phone,
  email: business.email,

  address: {
    "@type": "PostalAddress",

    addressLocality: business.locality,
    addressRegion: business.region,
    addressCountry: "LK",
  },

  contactPoint: [
    {
      "@type": "ContactPoint",

      telephone: business.phone,

      contactType: "customer service",

      email: business.email,

      areaServed: "LK",
    },
    {
      "@type": "ContactPoint",

      telephone: business.secondaryPhone,

      contactType: "customer service",

      areaServed: "LK",
    },
  ],
  mainEntityOfPage: {
    "@id": absoluteUrl("/about#webpage"),
  },

  areaServed: serviceAreaSchema,
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",

  "@id": `${SITE_URL}/#website`,

  name: business.name,
  url: SITE_URL,

  inLanguage: "en-LK",

  publisher: {
    "@id": BUSINESS_ID,
  },
};

export function createServiceSchema({
  name,
  description,
  path,
  areaServed = serviceAreaSchema,
}) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",

    "@type": "Service",

    "@id": `${url}#service`,

    name,

    serviceType: name,

    description,

    url,

    provider: {
      "@id": BUSINESS_ID,
    },

    areaServed,
  };
}

export function createBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",

      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
