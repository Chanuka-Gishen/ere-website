import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";

import { rentalTypes } from "@/data/home";
import { getWhatsAppUrl } from "@/constants/business";

export default function RentalSection() {
  return (
    <section aria-labelledby="rental-heading" className="pb-16 md:pb-24">
      <div className="site-container">
        <div
          className="relative isolate overflow-hidden
          rounded-3xl bg-secondary text-white"
        >
          <div
            aria-hidden="true"
            className="absolute -top-32 -left-32
            size-96 rounded-full
            bg-primary/40 blur-[110px]"
          />

          <div className="relative grid lg:grid-cols-2">
            <div
              className="flex flex-col justify-center
              p-7 sm:p-12 lg:p-14"
            >
              <span
                className="mb-5 text-xs font-semibold
                tracking-[0.18em] text-accent uppercase"
              >
                Rent. Cool. Relax.
              </span>

              <h2
                id="rental-heading"
                className="text-3xl leading-tight
                font-bold tracking-tight
                sm:text-4xl lg:text-5xl"
              >
                Air conditioner rentals
                <span className="block text-accent">in Sri Lanka.</span>
              </h2>

              <p
                className="mt-5 text-base
                leading-8 text-slate-300"
              >
                Need temporary cooling without purchasing an air conditioner?
                Explore flexible AC rental solutions for weddings, corporate
                events, offices and residential spaces.
              </p>

              <ul className="mt-7 grid gap-4">
                {rentalTypes.map((item) => (
                  <li
                    key={item}
                    className="flex items-center
                    gap-3 text-sm text-slate-200"
                  >
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-accent"
                      aria-hidden="true"
                    />

                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/rental"
                  className="inline-flex min-h-12
                  items-center justify-center gap-2
                  rounded-xl bg-white px-6 py-3.5
                  text-sm font-semibold text-primary
                  transition-colors hover:bg-accent"
                >
                  Explore AC Rentals
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>

                <a
                  href={getWhatsAppUrl(
                    "Hello, I would like to inquire about AC rental availability and pricing.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12
                  items-center justify-center gap-2
                  rounded-xl border border-white/30
                  px-6 py-3.5 text-sm font-semibold
                  text-white transition-colors
                  hover:bg-white/10"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Rental Enquiry
                </a>
              </div>
            </div>

            <div
              className="group relative min-h-[320px]
              overflow-hidden bg-slate-800
              lg:min-h-full"
            >
              <Image
                src="/images/erengineers-ac-rental-hero.webp"
                alt="Floor-standing air conditioner rental setup at an event venue"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover
                transition-transform duration-700
                motion-safe:group-hover:scale-105"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0
                bg-linear-to-t from-secondary/60
                via-transparent to-transparent"
              />

              <div
                className="absolute right-6
                bottom-6 left-6"
              >
                <p className="text-xs tracking-widest uppercase text-white/80">
                  Flexible Rental Solutions
                </p>

                <p className="mt-2 text-2xl font-bold">
                  Cooling for every occasion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
