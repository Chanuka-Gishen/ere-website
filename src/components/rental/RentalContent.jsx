import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Heart,
  BriefcaseBusiness,
  LayoutGrid,
  House,
  Building2,
  Snowflake,
  CalendarDays,
  MessageCircle,
  ClipboardCheck,
  Truck,
  CheckCircle2,
  Plus,
  Info,
} from "lucide-react";

import RentalCard from "./RentalCard";

import Reveal from "@/components/animations/Reveal";

import WhatsAppCTA from "@/components/ui/WhatsAppCTA";

import { getWhatsAppUrl } from "@/constants/business";

import {
  rentalOptions,
  rentalApplications,
  rentalDurations,
  rentalProcess,
  rentalPriceFactors,
  rentalFaqs,
} from "@/data/rentals";

const applicationIcons = {
  heart: Heart,
  briefcase: BriefcaseBusiness,
  grid: LayoutGrid,
  house: House,
  building: Building2,
  snowflake: Snowflake,
};

const processIcons = [MessageCircle, ClipboardCheck, Truck, CheckCircle2];

function SectionHeading({ id, label, title, description, centered = false }) {
  return (
    <div className={`mb-12 max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      <span className="section-label">{label}</span>

      <h2 id={id} className="section-heading">
        {title}
      </h2>

      {description && <p className="section-description mt-5">{description}</p>}
    </div>
  );
}

export function RentalCatalogue() {
  return (
    <section
      id="rental-equipment"
      aria-labelledby="rental-catalogue-heading"
      className="section-padding bg-white"
    >
      <div className="site-container">
        <SectionHeading
          id="rental-catalogue-heading"
          label="Our Rental Equipment"
          title="Choose your cooling solution."
          description="Explore portable air conditioner rentals and event cooling equipment for different spaces and temporary cooling requirements."
          centered
        />

        <div
          className="mx-auto grid max-w-6xl
          auto-rows-fr items-stretch gap-7
          md:grid-cols-2"
        >
          {rentalOptions.map((option, index) => (
            <Reveal key={option.id} delay={index * 0.1} className="h-full">
              <RentalCard option={option} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RentalApplications() {
  return (
    <section
      aria-labelledby="rental-applications-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <SectionHeading
          id="rental-applications-heading"
          label="Cooling for Every Occasion"
          title="Air conditioner rentals for every requirement."
          description="From private functions to temporary workplaces, explore flexible air conditioning solutions without purchasing permanent equipment."
        />

        <div
          className="grid auto-rows-fr
          items-stretch gap-5 sm:grid-cols-2
          lg:grid-cols-3"
        >
          {rentalApplications.map((item, index) => {
            const Icon = applicationIcons[item.icon] || Snowflake;

            return (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.08}
                className="h-full"
              >
                <article
                  className="group flex h-full flex-col
                  rounded-2xl border border-slate-200
                  bg-white p-7 transition-all
                  duration-300 hover:border-primary/25
                  hover:shadow-lg"
                >
                  <div
                    className="flex size-14 shrink-0
                    items-center justify-center
                    rounded-2xl bg-primary-light
                    text-primary transition-colors
                    group-hover:bg-primary
                    group-hover:text-white"
                  >
                    <Icon size={27} aria-hidden="true" />
                  </div>

                  <h3
                    className="mt-6 text-xl font-bold
                    tracking-tight text-secondary"
                  >
                    {item.title}
                  </h3>

                  <p
                    className="mt-3 flex-1 text-sm
                    leading-7 text-slate-600"
                  >
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function RentalDurations() {
  return (
    <section
      aria-labelledby="rental-duration-heading"
      className="section-padding bg-white"
    >
      <div className="site-container">
        <SectionHeading
          id="rental-duration-heading"
          label="Flexible Rental Periods"
          title="Rent for as long as you need."
          description="Discuss daily, weekly or monthly air conditioner rental arrangements depending on equipment type, availability and your cooling requirements."
          centered
        />

        <div
          className="grid auto-rows-fr
          items-stretch gap-6 md:grid-cols-3"
        >
          {rentalDurations.map((item, index) => (
            <article
              key={item.title}
              className="relative flex h-full flex-col
              overflow-hidden rounded-3xl
              border border-slate-200
              bg-white p-8 transition-all
              duration-300 hover:shadow-xl
              hover:border-primary/25"
            >
              <span
                aria-hidden="true"
                className="absolute top-5 right-5
                text-5xl font-bold text-slate-100"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div
                className="relative flex size-14
                items-center justify-center
                rounded-xl bg-primary-light
                text-primary"
              >
                <CalendarDays size={27} aria-hidden="true" />
              </div>

              <p
                className="mt-7 text-xs font-semibold
                uppercase tracking-widest text-primary"
              >
                {item.label}
              </p>

              <h3
                className="mt-3 text-2xl
                font-bold text-secondary"
              >
                {item.title}
              </h3>

              <p
                className="mt-4 flex-1 text-sm
                leading-7 text-slate-600"
              >
                {item.description}
              </p>

              <a
                href={getWhatsAppUrl(item.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline mt-7 w-full"
              >
                Enquire Now
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EventCooling() {
  const requirements = [
    "Venue size and ceiling height",
    "Expected number of guests",
    "Event date and operating duration",
    "Available electrical connections",
    "Venue enclosure and ventilation",
    "Equipment placement and accessibility",
  ];

  return (
    <section aria-labelledby="event-cooling-heading" className="pb-16 md:pb-24">
      <div className="site-container">
        <div
          className="grid overflow-hidden
          rounded-3xl bg-secondary
          text-white lg:grid-cols-2"
        >
          <div
            className="group relative min-h-[320px]
            overflow-hidden bg-slate-800"
          >
            <Image
              src="/images/erengineers-ac-rental-hero.webp"
              alt="Floor-standing air conditioners arranged inside a covered event venue"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover
              transition-transform duration-700
              motion-safe:group-hover:scale-105"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0
              bg-linear-to-t from-secondary/70
              via-transparent to-transparent"
            />

            <div className="absolute right-6 bottom-6 left-6">
              <p
                className="text-xs uppercase
                tracking-widest text-accent"
              >
                Professional Event Cooling
              </p>

              <p className="mt-2 text-2xl font-bold">
                Comfortable spaces. Memorable events.
              </p>
            </div>
          </div>

          <div className="p-7 sm:p-10 lg:p-14">
            <span
              className="text-xs font-semibold
              uppercase tracking-[0.18em] text-accent"
            >
              Weddings & Corporate Events
            </span>

            <h2
              id="event-cooling-heading"
              className="mt-5 text-3xl leading-tight
              font-bold tracking-tight md:text-4xl"
            >
              Keep your guests
              <span className="block text-accent">comfortable.</span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-300">
              Planning a wedding, reception, exhibition or corporate function?
              Suitable air conditioning depends on more than the number of
              guests.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              Share your venue details with our team so we can discuss suitable
              temporary cooling arrangements.
            </p>

            <ul className="mt-7 space-y-4">
              {requirements.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3
                  text-sm text-slate-200"
                >
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-accent"
                    aria-hidden="true"
                  />

                  {item}
                </li>
              ))}
            </ul>

            <a
              href={getWhatsAppUrl(
                "Hello EREngineers, I am planning an event and would like assistance with air conditioning rental requirements.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12
              items-center justify-center gap-3
              rounded-xl bg-white px-6 py-3.5
              text-sm font-semibold text-primary
              transition-colors hover:bg-accent"
            >
              <MessageCircle size={19} aria-hidden="true" />
              Discuss Your Event
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RentalPricing() {
  return (
    <section
      aria-labelledby="rental-pricing-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <div
          className="grid items-start gap-10
          lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
        >
          <div>
            <span className="section-label">AC Rental Pricing</span>

            <h2 id="rental-pricing-heading" className="section-heading">
              How much does AC rental cost in Sri Lanka?
            </h2>

            <p className="section-description mt-5">
              Air conditioner rental prices depend on equipment capacity, rental
              duration, delivery location and installation requirements.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Contact our team with your requirements to confirm current rental
              charges and equipment availability.
            </p>

            <WhatsAppCTA
              className="mt-7"
              message="Hello, I would like information about your current AC rental prices and available equipment."
            >
              Ask About Rental Prices
            </WhatsAppCTA>
          </div>

          <div>
            <div
              className="overflow-hidden rounded-2xl
              border border-slate-200 bg-white"
            >
              <div
                className="border-b border-slate-200
                px-6 py-5"
              >
                <h3 className="font-bold text-secondary">
                  Factors affecting rental charges
                </h3>
              </div>

              <div className="divide-y divide-slate-100">
                {rentalPriceFactors.map((item, index) => (
                  <div key={item.title} className="flex items-start gap-4 p-6">
                    <span
                      aria-hidden="true"
                      className="flex size-10 shrink-0
                      items-center justify-center
                      rounded-xl bg-primary-light
                      text-sm font-bold text-primary"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h4 className="font-semibold text-secondary">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="mt-5 flex items-start gap-3
              rounded-xl border border-primary/10
              bg-primary-light p-5"
            >
              <Info
                size={20}
                className="mt-0.5 shrink-0 text-primary"
                aria-hidden="true"
              />

              <p className="text-sm leading-7 text-primary-dark">
                Equipment availability, rental rates and delivery arrangements
                should be confirmed before finalizing your booking.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RentalProcess() {
  return (
    <section
      aria-labelledby="rental-process-heading"
      className="section-padding bg-white"
    >
      <div className="site-container">
        <SectionHeading
          id="rental-process-heading"
          label="How It Works"
          title="Your cooling solution in four simple steps."
          description="Discuss your requirements and arrange suitable equipment for your preferred rental period."
          centered
        />

        <ol
          className="grid auto-rows-fr items-stretch
          gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {rentalProcess.map((item, index) => {
            const Icon = processIcons[index];

            return (
              <li
                key={item.title}
                className="group flex h-full flex-col
                rounded-2xl border border-slate-200
                p-6 transition-colors
                hover:border-primary/25 hover:bg-surface"
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex size-13
                    items-center justify-center
                    rounded-xl bg-primary-light
                    text-primary"
                  >
                    <Icon size={25} aria-hidden="true" />
                  </div>

                  <span className="text-3xl font-bold text-slate-200">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-secondary">
                  {item.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function RentalFAQ() {
  return (
    <section
      aria-labelledby="rental-faq-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <div
          className="grid gap-12
          lg:grid-cols-[0.75fr_1.25fr]
          lg:gap-20"
        >
          <div>
            <span className="section-label">Frequently Asked Questions</span>

            <h2 id="rental-faq-heading" className="section-heading">
              Air conditioner rental
              <span className="block text-primary">FAQs.</span>
            </h2>

            <p className="section-description mt-5">
              Everything you need to know about portable AC rentals, event
              cooling, pricing and rental arrangements.
            </p>

            <WhatsAppCTA className="mt-7">Ask Our Team</WhatsAppCTA>
          </div>

          <div className="space-y-3">
            {rentalFaqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group overflow-hidden
                rounded-xl border border-slate-200
                bg-white transition-colors
                open:border-primary/25"
              >
                <summary
                  className="flex cursor-pointer
                  items-center justify-between
                  gap-4 p-5 text-sm font-semibold
                  text-secondary sm:text-base"
                >
                  {faq.question}

                  <span
                    className="flex size-8 shrink-0
                    items-center justify-center
                    rounded-full bg-primary-light
                    text-primary"
                  >
                    <Plus
                      size={18}
                      aria-hidden="true"
                      className="transition-transform
                      duration-300 group-open:rotate-45"
                    />
                  </span>
                </summary>

                <div className="px-5 pb-5">
                  <p className="text-sm leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function RentalRelatedServices() {
  const links = [
    {
      title: "AC Installation",
      href: "/services/installation",
    },
    {
      title: "AC Servicing",
      href: "/services/maintenance",
    },
    {
      title: "AC Repairs",
      href: "/services/repair",
    },
  ];

  return (
    <section
      aria-labelledby="rental-related-heading"
      className="py-12 md:py-16"
    >
      <div className="site-container">
        <h2
          id="rental-related-heading"
          className="text-2xl font-bold text-secondary"
        >
          Need a permanent cooling solution?
        </h2>

        <p className="mt-3 text-sm leading-7 text-slate-600">
          Explore our professional air conditioner installation, servicing and
          repair solutions.
        </p>

        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center
              justify-between gap-3 rounded-xl
              border border-slate-200 p-5
              text-sm font-semibold text-secondary
              transition-colors
              hover:border-primary/25
              hover:bg-surface hover:text-primary"
            >
              {item.title}

              <ArrowUpRight
                size={19}
                className="text-primary
                transition-transform
                motion-safe:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
