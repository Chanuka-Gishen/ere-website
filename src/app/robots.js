import { absoluteUrl, SITE_INDEXABLE } from "@/lib/seo";

export default function robots() {
  return {
    rules: {
      userAgent: "*",

      allow: "/",

      disallow: ["/api/"],
    },

    ...(SITE_INDEXABLE && {
      sitemap: absoluteUrl("/sitemap.xml"),
    }),
  };
}
