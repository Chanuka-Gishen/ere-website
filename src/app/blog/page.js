import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight, BookOpen } from "lucide-react";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ContactBanner from "@/components/ui/ContactBanner";
import ContentCard from "@/components/content/ContentCard";
import Reveal from "@/components/animations/Reveal";
import JsonLd from "@/components/seo/JsonLd";

import { articles, getArticlePath } from "@/data/articles";

import { business } from "@/constants/business";

import { createMetadata, absoluteUrl } from "@/lib/seo";

import { BUSINESS_ID } from "@/lib/schema";

const pagePath = "/blog";

const pageTitle = "AC Maintenance Tips & Air Conditioning Guides";

const pageDescription =
  "Explore practical air conditioning advice, AC maintenance guides, troubleshooting tips and installation insights from EREngineers Sri Lanka.";

export const metadata = createMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
  image: "/images/blog/erengineers-blog-ac-service-frequency-srilanka.webp",
  index: articles.some((article) => article.readyForIndexing),
});

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": absoluteUrl("/blog#blog"),
  name: "EREngineers Knowledge Hub",
  description: pageDescription,
  url: absoluteUrl(pagePath),
  inLanguage: "en-LK",
  publisher: {
    "@id": BUSINESS_ID,
  },
  isPartOf: {
    "@id": absoluteUrl("/#website"),
  },
};

export default function BlogPage() {
  const featured = articles.find((article) => article.featured) || articles[0];

  const latestArticles = articles.filter(
    (article) => article.slug !== featured?.slug,
  );

  return (
    <>
      <JsonLd data={blogSchema} />

      {/* Compact editorial hero */}

      <section
        className="relative isolate overflow-hidden
        bg-secondary text-white"
      >
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-24
          -z-10 size-96 rounded-full
          bg-primary/40 blur-[100px]"
        />

        <div className="site-container pt-7 pb-14 md:pb-20">
          <Breadcrumbs light items={[{ name: "Blog", path: "/blog" }]} />

          <div className="hero-enter mt-10 max-w-3xl">
            <span
              className="inline-flex items-center
              gap-2 text-xs font-semibold uppercase
              tracking-widest text-accent"
            >
              <BookOpen size={17} aria-hidden="true" />
              The EREngineers Knowledge Hub
            </span>

            <h1
              className="inner-hero-heading mt-5
              font-bold tracking-tight"
            >
              Expert insights.
              <span className="block text-accent">Smarter cooling.</span>
            </h1>

            <p
              className="mt-5 max-w-2xl text-base
              leading-8 text-slate-300"
            >
              Practical air conditioning advice, maintenance guides and
              technical insights from EREngineers, established in{" "}
              {business.foundedYear}.
            </p>
          </div>
        </div>
      </section>

      {/* Featured article */}

      {featured && (
        <section
          aria-labelledby="featured-article-heading"
          className="section-padding bg-white"
        >
          <div className="site-container">
            <span className="section-label">Editor's Selection</span>

            <h2 id="featured-article-heading" className="section-heading">
              Featured article.
            </h2>

            <Reveal className="mt-8">
              <article
                className="group grid overflow-hidden
                rounded-3xl border border-slate-200
                bg-surface lg:grid-cols-2"
              >
                <div
                  className="relative min-h-[260px]
                  overflow-hidden lg:min-h-[380px]"
                >
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover
                    transition-transform duration-700
                    motion-safe:group-hover:scale-105"
                  />
                </div>

                <div
                  className="flex flex-col justify-center
                  p-7 sm:p-10 lg:p-14"
                >
                  <span
                    className="text-xs font-semibold
                    uppercase tracking-widest text-primary"
                  >
                    {featured.category}
                  </span>

                  <h3
                    className="mt-5 text-3xl font-bold
                    tracking-tight text-secondary
                    md:text-4xl"
                  >
                    {featured.title}
                  </h3>

                  <p
                    className="mt-5 text-base
                    leading-8 text-slate-600"
                  >
                    {featured.description}
                  </p>

                  <p className="mt-5 text-xs text-muted">By EREngineers</p>

                  <Link
                    href={getArticlePath(featured.slug)}
                    className="btn-primary mt-7 self-start"
                  >
                    Read Full Article
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </section>
      )}

      {/* Article catalogue */}

      <section
        aria-labelledby="latest-articles-heading"
        className="section-padding bg-surface"
      >
        <div className="site-container">
          <span className="section-label">The Knowledge Hub</span>

          <h2 id="latest-articles-heading" className="section-heading">
            Latest insights.
          </h2>

          <p className="section-description mt-5">
            Explore useful air conditioning information for your home, office or
            business.
          </p>

          <div
            className="mt-10 grid auto-rows-fr
            items-stretch gap-6
            sm:grid-cols-2 lg:grid-cols-3"
          >
            {latestArticles.map((article, index) => (
              <Reveal
                key={article.slug}
                delay={(index % 3) * 0.08}
                className="h-full"
              >
                <ContentCard
                  entry={article}
                  href={getArticlePath(article.slug)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner
        title="Need professional AC assistance?"
        description="Speak directly with EREngineers about your air conditioning installation, maintenance, repair or rental requirements."
        message="Hello EREngineers, I would like assistance with my air conditioning requirements."
      />
    </>
  );
}
