import Image from "next/image";

import { Snowflake, Wind, Zap, CalendarDays, CheckCircle2 } from "lucide-react";

import WhatsAppCTA from "@/components/ui/WhatsAppCTA";

export default function RentalCard({ option }) {
  return (
    <article
      id={`rental-${option.id}`}
      className="group flex h-full flex-col
      overflow-hidden rounded-3xl border
      border-slate-200 bg-white
      transition-all duration-500
      hover:border-primary/25 hover:shadow-xl"
    >
      <div
        className="relative aspect-[16/10]
        overflow-hidden bg-surface"
      >
        {option.image ? (
          <Image
            src={option.image}
            alt={option.imageAlt}
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover
            transition-transform duration-700
            motion-safe:group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 flex
            flex-col items-center justify-center
            bg-linear-to-br from-primary-light
            to-white"
          >
            <div
              className="flex size-28 items-center
              justify-center rounded-full bg-white
              text-primary shadow-sm"
            >
              <Snowflake size={56} strokeWidth={1.2} aria-hidden="true" />
            </div>

            <p
              className="mt-4 text-sm font-semibold
              tracking-widest text-primary uppercase"
            >
              Portable Cooling
            </p>
          </div>
        )}

        <span
          className="absolute top-5 left-5
          rounded-full bg-white/95 px-4 py-2
          text-xs font-semibold text-primary
          shadow-sm"
        >
          {option.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3
          className="text-2xl font-bold
          tracking-tight text-secondary"
        >
          {option.name}
        </h3>

        <p className="mt-4 text-sm leading-7 text-slate-600">
          {option.description}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-surface p-4">
            <Wind size={21} className="mb-3 text-primary" aria-hidden="true" />

            <p className="text-xs text-muted">Reference Capacity</p>

            <p className="mt-1 text-lg font-bold text-secondary">
              {option.capacity}
            </p>
          </div>

          <div className="rounded-xl bg-surface p-4">
            <Zap size={21} className="mb-3 text-primary" aria-hidden="true" />

            <p className="text-xs text-muted">Reference Power</p>

            <p className="mt-1 text-lg font-bold text-secondary">
              {option.power}
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs leading-5 text-muted">
          Specifications are indicative. Confirm the available equipment model
          before booking.
        </p>

        <div
          className="mt-4 flex items-center gap-3
          rounded-xl border border-slate-200 p-4"
        >
          <CalendarDays
            size={21}
            className="shrink-0 text-primary"
            aria-hidden="true"
          />

          <div>
            <p className="text-xs text-muted">Rental Periods</p>

            <p className="mt-1 text-sm font-semibold text-secondary">
              {option.duration}
            </p>
          </div>
        </div>

        <ul className="mt-7 flex-1 space-y-4">
          {option.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3
              text-sm text-slate-600"
            >
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-primary"
                aria-hidden="true"
              />

              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-7">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
            Best suited for
          </p>

          <ul className="flex flex-wrap gap-2">
            {option.bestFor.map((item) => (
              <li
                key={item}
                className="rounded-full bg-primary-light
                px-3 py-2 text-xs font-medium
                text-primary"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Rental enquiry */}

        <div className="mt-8 border-t border-slate-200 pt-6">
          <p className="text-xs text-muted">Rental Pricing</p>

          <p className="mt-1 text-2xl font-bold text-secondary">
            Contact for rates
          </p>

          <p className="mt-2 text-xs leading-6 text-muted">
            Rates depend on equipment, rental duration and delivery
            requirements.
          </p>

          <WhatsAppCTA message={option.message} className="mt-5 w-full">
            Check Availability
          </WhatsAppCTA>
        </div>
      </div>
    </article>
  );
}
