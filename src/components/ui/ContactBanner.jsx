import Link from "next/link";

import { Phone, MessageCircle, ArrowUpRight } from "lucide-react";

import { business, getWhatsAppUrl } from "@/constants/business";

export default function ContactBanner({
  title = "Let's find the right cooling solution.",
  description = "Speak directly with our team about your air conditioning requirements.",
  message = "Hello, I would like to inquire about your AC services.",
}) {
  return (
    <section
      aria-labelledby="contact-banner-heading"
      className="py-12 md:py-16"
    >
      <div className="site-container">
        <div
          className="relative isolate overflow-hidden
          rounded-3xl bg-secondary
          px-6 py-10 text-white
          sm:px-10 md:py-14 lg:px-14"
        >
          <div
            aria-hidden="true"
            className="absolute -top-40 -right-32
            size-96 rounded-full
            bg-primary/60 blur-[100px]"
          />

          <div
            className="relative flex flex-col
            items-start justify-between gap-8
            lg:flex-row lg:items-center"
          >
            <div className="max-w-xl">
              <span
                className="text-xs font-semibold
                uppercase tracking-[0.18em]
                text-accent"
              >
                We're here to help
              </span>

              <h2
                id="contact-banner-heading"
                className="mt-4 text-3xl
                leading-tight font-bold
                tracking-tight md:text-4xl"
              >
                {title}
              </h2>

              <p
                className="mt-4 text-sm
                leading-7 text-slate-300
                md:text-base"
              >
                {description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:max-w-xs">
              <a
                href={getWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12
                items-center justify-center gap-2
                rounded-xl bg-white px-6 py-3
                text-sm font-semibold text-primary
                transition-colors hover:bg-accent"
              >
                <MessageCircle size={19} aria-hidden="true" />
                Chat on WhatsApp
              </a>

              <a
                href={`tel:${business.phone}`}
                className="inline-flex min-h-12
                items-center justify-center gap-2
                rounded-xl border border-white/30
                px-6 py-3 text-sm font-semibold
                transition-colors hover:bg-white/10"
              >
                <Phone size={17} aria-hidden="true" />
                Call Us
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center
                gap-2 px-2 py-3 text-sm font-medium
                text-slate-300 transition-colors
                hover:text-white"
              >
                View Contact Details
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
