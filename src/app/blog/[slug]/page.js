import { notFound } from "next/navigation";

import ArticleContent from "@/components/content/ArticleContent";
import JsonLd from "@/components/seo/JsonLd";

import { articles, getArticleBySlug, getArticlePath } from "@/data/articles";

import { createMetadata, absoluteUrl } from "@/lib/seo";

import { BUSINESS_ID } from "@/lib/schema";
import { business } from "@/constants/business";

/* Static route generation */

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

/* Individual article metadata */

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return createMetadata({
    title: article.seoTitle || article.title,

    description: article.description,

    path: getArticlePath(article.slug),

    image: article.image,

    type: "article",

    index: article.readyForIndexing,
  });
}

/* Article page */

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;

  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const path = getArticlePath(article.slug);

  const pageUrl = absoluteUrl(path);

  const articleSchema = {
    "@context": "https://schema.org",

    "@type": "BlogPosting",

    "@id": `${pageUrl}#article`,

    headline: article.title,

    description: article.description,

    url: pageUrl,

    image: absoluteUrl(article.image),

    articleSection: article.category,

    inLanguage: "en-LK",

    author: {
      "@type": "Organization",

      "@id": BUSINESS_ID,

      name: business.name,

      url: absoluteUrl("/about"),
    },

    publisher: {
      "@id": BUSINESS_ID,
    },

    mainEntityOfPage: {
      "@type": "WebPage",

      "@id": pageUrl,
    },

    isPartOf: {
      "@id": absoluteUrl("/blog#blog"),
    },

    ...(article.publishedAt && {
      datePublished: article.publishedAt,
    }),

    ...(article.updatedAt && {
      dateModified: article.updatedAt,
    }),
  };

  const relatedArticles = articles
    .filter((item) => item.slug !== article.slug)
    .sort(
      (a, b) =>
        Number(b.serviceId === article.serviceId) -
        Number(a.serviceId === article.serviceId),
    )
    .slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema} />

      <ArticleContent entry={article} related={relatedArticles} />
    </>
  );
}
