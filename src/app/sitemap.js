import { absoluteUrl, SITE_INDEXABLE } from "@/lib/seo";

import { articles, getArticlePath } from "@/data/articles";

const publishedRoutes = [
  "/",
  "/services",
  "/services/installation",
  "/services/maintenance",
  "/services/repair",
  "/services/relocation",
  "/rental",
  "/about",
  "/contact",
];

export default function sitemap() {
  if (!SITE_INDEXABLE) {
    return [];
  }

  const approvedArticles = articles.filter(
    (article) => article.readyForIndexing,
  );

  const routes = [
    ...publishedRoutes,

    ...(approvedArticles.length > 0 ? ["/blog"] : []),

    ...approvedArticles.map((article) => getArticlePath(article.slug)),
  ];

  return [...new Set(routes)].map((path) => ({
    url: absoluteUrl(path),
  }));
}
