import PageHero from "@/components/ui/PageHero";
import ContactBanner from "@/components/ui/ContactBanner";
import JsonLd from "@/components/seo/JsonLd";

import {
  AboutStatistics,
  AboutStory,
  MissionVision,
  AboutValues,
  AboutExpertise,
  AboutCommitment,
} from "@/components/about/AboutContent";

import { createMetadata, absoluteUrl } from "@/lib/seo";

import { BUSINESS_ID } from "@/lib/schema";
import { business } from "@/constants/business";

const pagePath = "/about";

const pageImage = "/images/about/erengineers-about-main-hero.webp";

const pageTitle = `About Us - Air Conditioning Experts Since ${business.foundedYear}`;

const pageDescription = `Established in ${business.foundedYear}, EREngineers provides professional AC installation, servicing, repairs and rental solutions in Sri Lanka.`;

export const metadata = createMetadata({
  title: pageTitle,

  description: pageDescription,

  path: pagePath,

  image: pageImage,
});

const aboutPageSchema = {
  "@context": "https://schema.org",

  "@type": "AboutPage",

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

  primaryImageOfPage: {
    "@type": "ImageObject",

    url: absoluteUrl(pageImage),
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutPageSchema} />

      <PageHero
        eyebrow={`Engineering Comfort Since ${business.foundedYear}`}
        title="Built on Experience."
        highlight="Driven by Quality."
        description={`Established in ${business.foundedYear}, EREngineers provides professional air conditioning solutions for residential and commercial customers in Sri Lanka.`}
        image={pageImage}
        imageAlt="Air conditioning technician with professional servicing equipment"
        breadcrumbs={[
          {
            name: "About Us",
            path: "/about",
          },
        ]}
        whatsappMessage="Hello EREngineers, I would like to learn more about your company and air conditioning services."
        buttonText="Speak With Our Team"
      />

      <AboutStatistics />

      <AboutStory />

      <MissionVision />

      <AboutValues />

      <AboutExpertise />

      <AboutCommitment />

      <ContactBanner
        title="Experience the EREngineers difference."
        description={`With industry experience dating back to ${business.foundedYear}, our team is here to discuss your air conditioning requirements and help you explore suitable cooling solutions.`}
        message="Hello EREngineers, I would like to discuss my air conditioning requirements."
      />
    </>
  );
}
