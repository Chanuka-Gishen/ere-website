import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  CalendarDays,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import WhatsAppCTA from "@/components/ui/WhatsAppCTA";
import ContactBanner from "@/components/ui/ContactBanner";
import ContentCard from "./ContentCard";

import { business } from "@/constants/business";
import { services } from "@/data/services";

export default function ArticleContent({
  entry,
  basePath = "/blog",
  collectionName = "Blog",
  related = [],
  relatedTitle = "Related articles.",
}) {
  const service = services.find((item) => item.id === entry.serviceId);

  const path = `${basePath}/${entry.slug}`;

  const message =
    service?.message ||
    "Hello EREngineers, I would like to inquire about your air conditioning services.";

  return (
    <>
      {/* Editorial article header */}

      <header className="bg-secondary text-white">
        <div className="site-container pt-7 pb-14 md:pb-20">
          <Breadcrumbs
            light
            items={[
              {
                name: collectionName,
                path: basePath,
              },
              {
                name: entry.title,
                path,
              },
            ]}
          />

          <div className="hero-enter mt-10 max-w-4xl">
            <span
              className="text-xs font-semibold
              uppercase tracking-widest text-accent"
            >
              {entry.category}
            </span>

            <h1
              className="mt-5 text-3xl font-bold
              leading-tight tracking-tight
              sm:text-4xl lg:text-5xl"
            >
              {entry.title}
            </h1>

            <p
              className="mt-6 max-w-3xl text-base
              leading-8 text-slate-300"
            >
              {entry.description}
            </p>

            <div
              className="mt-7 flex flex-wrap
              items-center gap-5 text-sm
              text-slate-300"
            >
              <Link
                href="/about"
                className="flex items-center gap-3
                transition-colors hover:text-white"
              >
                <span
                  className="flex size-10
                  items-center justify-center
                  rounded-full bg-white/10
                  font-bold text-accent"
                >
                  ER
                </span>

                <span>By {business.name}</span>
              </Link>

              {entry.publishedAt && (
                <span className="flex items-center gap-2">
                  <CalendarDays size={17} aria-hidden="true" />

                  <time dateTime={entry.publishedAt}>{entry.publishedAt}</time>
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="site-container py-12 md:py-16">
        {/* Cover image */}

        {entry.image && (
          <div
            className="relative aspect-[16/9]
            max-h-[480px] overflow-hidden
            rounded-3xl bg-surface"
          >
            <Image
              src={entry.image}
              alt={entry.imageAlt}
              fill
              sizes="(max-width: 1279px) 100vw, 1184px"
              preload
              className="object-cover"
            />
          </div>
        )}

        {/* Main editorial layout */}

        <div
          className="mt-12 grid items-start gap-12
          lg:grid-cols-[minmax(0,1fr)_300px]
          lg:gap-16"
        >
          <article className="min-w-0">
            <p
              className="text-lg leading-9
              font-medium text-slate-700"
            >
              {entry.introduction}
            </p>

            {/* Mobile table of contents */}

            <details
              className="mt-8 rounded-2xl border
              border-slate-200 bg-surface
              p-5 lg:hidden"
            >
              <summary
                className="cursor-pointer
                font-semibold text-secondary"
              >
                In this article
              </summary>

              <ol className="mt-4 space-y-3 text-sm">
                {entry.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      href={`#section-${index + 1}`}
                      className="text-primary hover:underline"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </details>

            {/* Article sections */}

            {entry.sections.map((section, index) => (
              <section
                key={section.heading}
                id={`section-${index + 1}`}
                className="mt-12 scroll-mt-40"
              >
                <h2
                  className="text-2xl font-bold
                  tracking-tight text-secondary
                  md:text-3xl"
                >
                  {section.heading}
                </h2>

                <div
                  className="mt-5 space-y-5
                  text-base leading-8 text-slate-600"
                >
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.points?.length > 0 && (
                  <ul
                    className="mt-6 space-y-3
                    rounded-2xl bg-surface p-6"
                  >
                    {section.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start
                        gap-3 text-sm leading-7
                        text-slate-700"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-1 shrink-0 text-primary"
                          aria-hidden="true"
                        />

                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Conclusion */}

            <section className="mt-12">
              <h2
                className="text-2xl font-bold
                text-secondary"
              >
                Final thoughts
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600">
                {entry.conclusion}
              </p>
            </section>

            {/* Contextual commercial service link */}

            {service && (
              <div
                className="mt-10 rounded-2xl
                border border-primary/15 bg-primary-light p-7"
              >
                <p
                  className="text-xs font-semibold
                  uppercase tracking-widest text-primary"
                >
                  Professional assistance
                </p>

                <h2 className="mt-3 text-xl font-bold text-secondary">
                  {service.title}
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={service.href} className="btn-primary">
                    Explore Service
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>

                  <WhatsAppCTA message={message}>Contact Our Team</WhatsAppCTA>
                </div>
              </div>
            )}

            {/* Supporting references */}

            {entry.references?.length > 0 && (
              <section
                className="mt-12 border-t
                border-slate-200 pt-8"
              >
                <h2 className="text-xl font-bold text-secondary">
                  Further reading
                </h2>

                <ul className="mt-4 space-y-3">
                  {entry.references.map((reference) => (
                    <li key={reference.url}>
                      <a
                        href={reference.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-words text-sm
                        leading-7 text-primary hover:underline"
                      >
                        {reference.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Author information */}

            <div
              className="mt-10 flex items-start gap-4
              rounded-2xl border border-slate-200 p-6"
            >
              <span
                className="flex size-12 shrink-0
                items-center justify-center rounded-xl
                bg-primary-light font-bold text-primary"
              >
                ER
              </span>

              <div>
                <p className="font-bold text-secondary">EREngineers</p>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Professional air conditioning solutions in Sri Lanka since{" "}
                  {business.foundedYear}.
                </p>

                <Link
                  href="/about"
                  className="mt-3 inline-flex items-center
                  gap-2 text-sm font-semibold text-primary"
                >
                  About Our Company
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          {/* Desktop sidebar */}

          <aside
            className="hidden space-y-5
            lg:sticky lg:top-36 lg:block"
          >
            <nav
              aria-label="Article contents"
              className="rounded-2xl border
              border-slate-200 bg-white p-6"
            >
              <div className="flex items-center gap-3">
                <BookOpen
                  size={20}
                  className="text-primary"
                  aria-hidden="true"
                />

                <h2 className="font-bold text-secondary">In this article</h2>
              </div>

              <ol className="mt-5 space-y-4">
                {entry.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      href={`#section-${index + 1}`}
                      className="text-sm leading-6
                      text-slate-600 transition-colors
                      hover:text-primary"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div
              className="rounded-2xl bg-secondary
              p-6 text-white"
            >
              <h2 className="text-xl font-bold">
                Need professional assistance?
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Speak directly with our air conditioning team.
              </p>

              <WhatsAppCTA message={message} className="mt-5 w-full">
                Chat on WhatsApp
              </WhatsAppCTA>

              <a
                href={`tel:${business.phone}`}
                className="mt-4 block text-center
                text-sm font-semibold text-accent"
              >
                {business.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </div>

      {/* Related content */}

      {related.length > 0 && (
        <section className="section-padding bg-surface">
          <div className="site-container">
            <span className="section-label">Explore More</span>

            <h2 className="section-heading">{relatedTitle}</h2>

            <div
              className="mt-8 grid auto-rows-fr
              items-stretch gap-6
              sm:grid-cols-2 lg:grid-cols-3"
            >
              {related.map((item) => (
                <ContentCard
                  key={item.slug}
                  entry={item}
                  href={`${basePath}/${item.slug}`}
                  action={
                    basePath === "/projects" ? "View Project" : "Read Article"
                  }
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactBanner
        title="Let's discuss your air conditioning requirements."
        description="Contact EREngineers directly for professional assistance with your cooling equipment."
        message={message}
      />
    </>
  );
}
