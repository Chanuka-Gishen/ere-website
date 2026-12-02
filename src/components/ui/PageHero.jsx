import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import WhatsAppCTA from "@/components/ui/WhatsAppCTA";

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt,
  breadcrumbs = [],
  whatsappMessage,
  buttonText = "Book a Service",
}) {
  return (
    <section
      aria-labelledby="page-hero-heading"
      className="relative isolate overflow-hidden
      bg-secondary text-white"
    >
      {/* Decorative background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        -top-48 -left-40 size-[500px]
        rounded-full bg-primary/40 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        right-0 bottom-0 size-72
        rounded-full bg-accent/10 blur-[100px]"
      />

      <div
        className="site-container relative
        pt-6 pb-10 md:pt-8 md:pb-14"
      >
        <Breadcrumbs items={breadcrumbs} light />

        <div
          className="inner-page-hero mt-8 grid
          items-center gap-8
          lg:grid-cols-[1.1fr_0.9fr]
          lg:gap-14"
        >
          {/* Page content */}

          <div className="hero-enter">
            <span
              className="inline-flex items-center gap-2
              text-xs font-semibold uppercase
              tracking-[0.18em] text-accent"
            >
              <span
                className="size-2 rounded-full bg-accent"
                aria-hidden="true"
              />

              {eyebrow}
            </span>

            <h1
              id="page-hero-heading"
              className="inner-hero-heading mt-5
              font-bold tracking-[-0.035em]"
            >
              {title}

              {highlight && (
                <span className="block text-accent">{highlight}</span>
              )}
            </h1>

            <p
              className="mt-5 max-w-xl text-base
              leading-relaxed text-slate-300"
            >
              {description}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <WhatsAppCTA
                message={whatsappMessage}
                className="border border-white/15"
              >
                {buttonText}
              </WhatsAppCTA>

              <Link
                href="/contact"
                className="inline-flex min-h-12
                items-center justify-center gap-2
                rounded-xl border border-white/30
                px-6 py-3 text-sm font-semibold
                text-white transition-colors
                hover:bg-white hover:text-secondary"
              >
                Contact Us
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Hero photograph */}

          {image && (
            <div className="hero-image-enter relative">
              <div
                aria-hidden="true"
                className="absolute -inset-2
                rounded-[1.8rem] border border-white/10"
              />

              <div
                className="inner-hero-image relative
                overflow-hidden rounded-[1.5rem]
                bg-slate-800"
              >
                <Image
                  src={image}
                  alt={imageAlt || ""}
                  fill
                  preload
                  sizes="(max-width: 1023px) 100vw, 45vw"
                  className="object-cover"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0
                  bg-linear-to-t from-secondary/30
                  to-transparent"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
