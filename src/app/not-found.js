import Link from "next/link";

import { Snowflake, ArrowLeft, ArrowUpRight } from "lucide-react";

import WhatsAppCTA from "@/components/ui/WhatsAppCTA";

export default function NotFound() {
  return (
    <section
      className="flex min-h-[65svh]
      items-center bg-surface py-16"
    >
      <div className="site-container">
        <div
          className="mx-auto max-w-2xl
          text-center"
        >
          <div
            className="mx-auto flex size-24
            items-center justify-center
            rounded-3xl bg-primary-light
            text-primary"
          >
            <Snowflake size={48} strokeWidth={1.5} aria-hidden="true" />
          </div>

          <p
            className="mt-7 text-7xl
            font-bold tracking-tight
            text-primary sm:text-9xl"
          >
            404
          </p>

          <h1
            className="mt-5 text-3xl
            font-bold tracking-tight
            text-secondary md:text-4xl"
          >
            This page has cooled off.
          </h1>

          <p className="section-description mx-auto mt-5 max-w-xl">
            The page you are looking for may have been moved or is no longer
            available.
          </p>

          <div
            className="mt-8 flex flex-wrap
            justify-center gap-3"
          >
            <Link href="/" className="btn-primary">
              <ArrowLeft size={18} />
              Back to Homepage
            </Link>

            <Link href="/services" className="btn-outline">
              Explore Services
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="mt-6">
            <WhatsAppCTA>Contact Our Team</WhatsAppCTA>
          </div>
        </div>
      </div>
    </section>
  );
}
