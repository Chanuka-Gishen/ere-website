import { Headset, Phone, ArrowUpRight, MessageCircle } from "lucide-react";

import Breadcrumbs from "@/components/ui/Breadcrumbs";
import WhatsAppCTA from "@/components/ui/WhatsAppCTA";

import { business, getWhatsAppUrl } from "@/constants/business";

export default function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="relative isolate overflow-hidden
      bg-secondary text-white"
    >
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
        <Breadcrumbs
          light
          items={[
            {
              name: "Contact Us",
              path: "/contact",
            },
          ]}
        />

        <div
          className="inner-page-hero mt-8 grid
          items-center gap-8
          lg:grid-cols-[1.15fr_0.85fr]
          lg:gap-16"
        >
          <div className="hero-enter">
            <span
              className="inline-flex items-center gap-2
              text-xs font-semibold uppercase
              tracking-[0.18em] text-accent"
            >
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-accent"
              />
              Engineering Comfort Since {business.foundedYear}
            </span>

            <h1
              id="contact-hero-heading"
              className="inner-hero-heading mt-5
              font-bold tracking-[-0.035em]"
            >
              Let's talk about
              <span className="block text-accent">your cooling needs.</span>
            </h1>

            <p
              className="mt-5 max-w-xl text-base
              leading-relaxed text-slate-300"
            >
              Contact EREngineers for professional air conditioner installation,
              servicing, repairs, relocation and rental solutions in Sri Lanka.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <WhatsAppCTA message="Hello EREngineers, I would like to inquire about your air conditioning services.">
                Chat on WhatsApp
              </WhatsAppCTA>

              <a
                href={`tel:${business.phone}`}
                className="inline-flex min-h-12
                items-center justify-center gap-2
                rounded-xl border border-white/30
                px-6 py-3 text-sm font-semibold
                text-white transition-colors
                hover:bg-white hover:text-secondary"
              >
                <Phone size={18} aria-hidden="true" />
                Call Our Team
              </a>
            </div>
          </div>

          <div
            className="hero-image-enter
            rounded-3xl border border-white/15
            bg-white/5 p-6 sm:p-8"
          >
            <div
              className="flex size-14 items-center
              justify-center rounded-2xl
              bg-white/10 text-accent"
            >
              <Headset size={30} aria-hidden="true" />
            </div>

            <h2 className="mt-5 text-2xl font-bold tracking-tight">
              We're here to help.
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              Speak directly with our team about service requirements and
              appointment availability.
            </p>

            <div
              className="mt-5 divide-y
              divide-white/10"
            >
              <a
                href={`tel:${business.phone}`}
                className="group flex items-center
                justify-between gap-3 py-4"
              >
                <div>
                  <p className="text-xs text-slate-300">Primary Contact</p>

                  <p className="mt-1 text-lg font-semibold">
                    {business.phoneDisplay}
                  </p>
                </div>

                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-accent"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`tel:${business.secondaryPhone}`}
                className="group flex items-center
                justify-between gap-3 py-4"
              >
                <div>
                  <p className="text-xs text-slate-300">Secondary Contact</p>

                  <p className="mt-1 text-lg font-semibold">
                    {business.secondaryPhoneDisplay}
                  </p>
                </div>

                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-accent"
                  aria-hidden="true"
                />
              </a>
            </div>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center
              gap-2 text-sm font-medium text-accent
              transition-colors hover:text-white"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Prefer messaging? Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
