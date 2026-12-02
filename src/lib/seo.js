import { business } from "@/constants/business";
import { GLOBAL_KEYWORDS, PAGE_KEYWORDS } from "@/constants/keywords";

export const SITE_URL = new URL(
  process.env.SITE_URL || "https://www.erengineers.lk",
).origin;

export const SITE_INDEXABLE = process.env.SITE_INDEXABLE === "true";

export const DEFAULT_OG_IMAGE = "/og-default.png";

export const DEFAULT_TITLE = `Air Conditioner Services Sri Lanka | ${business.name}`;

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

export function createMetadata({
  title,
  description = business.description,
  path = "/",
  image,
  type = "website",
  index = true,
  keywords = [],
}) {
  const pageUrl = absoluteUrl(path);

  const fullTitle = title ? `${title} | ${business.name}` : DEFAULT_TITLE;

  const allowIndex = SITE_INDEXABLE && index;

  const socialImage = image || DEFAULT_OG_IMAGE;

  const socialImageUrl = absoluteUrl(socialImage);

  const socialImages = [
    {
      url: socialImageUrl,

      alt: image
        ? fullTitle
        : "EREngineers – Professional Air Conditioning Solutions",

      ...(!image && {
        width: 1200,
        height: 630,
      }),
    },
  ];

  const pageKeywords = [
    ...new Set([
      ...GLOBAL_KEYWORDS,
      ...(PAGE_KEYWORDS[path] || []),
      ...keywords,
    ]),
  ];

  return {
    title,

    description,

    keywords: pageKeywords,

    alternates: {
      canonical: pageUrl,
    },

    robots: {
      index: allowIndex,
      follow: true,

      googleBot: {
        index: allowIndex,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      title: fullTitle,
      description,
      url: pageUrl,
      siteName: business.name,
      locale: "en_LK",
      type,
      images: socialImages,
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [socialImageUrl],
    },
  };
}
