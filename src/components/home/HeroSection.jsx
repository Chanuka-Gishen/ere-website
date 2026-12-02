import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  CheckCircle2,
  House,
  Building2,
  CalendarDays,
  Snowflake,
} from "lucide-react";

import WhatsAppCTA from "@/components/ui/WhatsAppCTA";
import { business } from "@/constants/business";

const categories = [
  {
    title: "Residential",
    description: "Comfort for your home",
    icon: House,
  },
  {
    title: "Commercial",
    description: "Cooling for your business",
    icon: Building2,
  },
  {
    title: "Events & Rentals",
    description: "Flexible cooling solutions",
    icon: CalendarDays,
  },
];

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-surface"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        -top-40 -right-40 size-[550px]
        rounded-full bg-accent/20 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        bottom-0 -left-32 size-80
        rounded-full bg-primary/5 blur-[100px]"
      />

      <div className="site-container relative">
        <div
          className="hero-layout grid items-center gap-8
  py-8 sm:py-10
  lg:grid-cols-[1fr_0.95fr] lg:gap-12"
        >
          <div className="hero-enter">
            <div
              className="mb-4 inline-flex items-center
              gap-2 rounded-full border border-primary/15
              bg-white/80 px-4 py-2"
            >
              <span
                className="size-2 rounded-full bg-primary"
                aria-hidden="true"
              />

              <span
                className="text-[10px] font-semibold
                tracking-[0.15em] text-primary
                uppercase sm:text-xs"
              >
                Engineering Comfort Since {business.foundedYear}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="hero-heading font-bold
  tracking-[-0.045em] text-secondary"
            >
              Expert air conditioner services
              <span className="block text-primary">in Sri Lanka.</span>
            </h1>

            <p
              className="mt-4 max-w-xl text-base
leading-relaxed text-slate-600"
            >
              Professional AC servicing, installation, repairs and flexible air
              conditioner rentals. Reliable cooling solutions for homes,
              businesses and events.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppCTA>Book a Service</WhatsAppCTA>

              <Link href="/services" className="btn-outline">
                Explore Services
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <div
              className="hero-trust mt-5 flex flex-wrap
gap-x-4 gap-y-2 text-sm text-slate-600"
            >
              {[
                "Residential & commercial",
                "Flexible service options",
                "Based in Moratuwa",
              ].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative hero-image-enter">
            <div
              aria-hidden="true"
              className="absolute -inset-3
              rounded-[2rem] border border-primary/10"
            />

            <div
              className="hero-photo relative
  overflow-hidden rounded-[1.6rem]
  bg-slate-200"
            >
              <Image
                src="/images/erengineers-ac-technician-hero.webp"
                alt="Air conditioning technician inspecting an outdoor AC unit"
                fill
                preload
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0
                bg-linear-to-t from-secondary/40
                via-transparent to-transparent"
              />
            </div>

            <div
              className="absolute right-4 bottom-4
              flex max-w-[90%] items-center gap-3
              rounded-2xl bg-white p-4 shadow-xl
              sm:right-6 sm:bottom-6 sm:p-5"
            >
              <div
                className="flex size-12 shrink-0
                items-center justify-center
                rounded-xl bg-primary-light text-primary"
              >
                <Snowflake size={25} aria-hidden="true" />
              </div>

              <div>
                <p className="text-sm font-bold text-secondary">
                  Complete AC Solutions
                </p>

                <p className="mt-1 text-xs text-muted">
                  Service · Install · Repair · Rent
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="hero-categories grid gap-3
border-t border-slate-200 py-3
sm:grid-cols-3 sm:gap-6"
        >
          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-3
rounded-xl px-3 py-2"
              >
                <div
                  className="flex size-11 shrink-0
                  items-center justify-center
                  rounded-xl bg-white text-primary"
                >
                  <Icon size={22} aria-hidden="true" />
                </div>

                <div>
                  <p className="font-semibold text-secondary">{item.title}</p>

                  <p className="text-xs text-muted">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
