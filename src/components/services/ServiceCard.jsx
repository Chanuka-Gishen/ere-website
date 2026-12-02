import Image from "next/image";
import Link from "next/link";

import {
  Settings2,
  Snowflake,
  Wrench,
  Truck,
  CalendarDays,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

import { getWhatsAppUrl } from "@/constants/business";

const icons = {
  maintenance: Settings2,
  installation: Snowflake,
  repair: Wrench,
  relocation: Truck,
  rental: CalendarDays,
};

export default function ServiceCard({ service }) {
  const Icon = icons[service.icon];

  return (
    <article
      className="group flex h-full flex-col
      overflow-hidden rounded-2xl
      border border-slate-200 bg-white
      transition-all duration-500
      hover:border-primary/25
      hover:shadow-xl
      motion-safe:hover:-translate-y-1"
    >
      <Link
        href={service.href}
        aria-label={`Explore ${service.title}`}
        className="relative block aspect-[16/9]
        overflow-hidden bg-surface"
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw,
          (max-width: 1023px) 50vw, 33vw"
          className="object-cover
          transition-transform duration-700
          motion-safe:group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0
          bg-linear-to-t from-secondary/30
          to-transparent"
        />

        <span
          className="absolute top-4 right-4
          rounded-full bg-white/95
          px-3 py-1.5 text-xs font-semibold
          text-primary backdrop-blur-sm"
        >
          {service.shortTitle}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-5 flex items-center justify-between">
          <div
            className="flex size-12 items-center
            justify-center rounded-xl
            bg-primary-light text-primary"
          >
            <Icon size={24} aria-hidden="true" />
          </div>

          <span
            aria-hidden="true"
            className="text-3xl font-bold
            tracking-tight text-slate-200"
          >
            {service.number}
          </span>
        </div>

        <h3
          className="text-xl font-bold
          tracking-tight text-secondary"
        >
          <Link
            href={service.href}
            className="transition-colors hover:text-primary"
          >
            {service.title}
          </Link>
        </h3>

        <p
          className="mt-3 text-sm
          leading-7 text-slate-600"
        >
          {service.description}
        </p>

        <ul className="mt-6 flex-1 space-y-3">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start
              gap-2.5 text-sm text-slate-600"
            >
              <CheckCircle2
                size={16}
                className="mt-0.5 shrink-0 text-primary"
                aria-hidden="true"
              />

              {feature}
            </li>
          ))}
        </ul>

        <div
          className="mt-7 flex items-center
          justify-between gap-3
          border-t border-slate-100 pt-5"
        >
          <Link
            href={service.href}
            aria-label={`Learn more about ${service.title}`}
            className="inline-flex items-center gap-2
            text-sm font-semibold text-primary
            transition-colors hover:text-primary-dark"
          >
            Explore Service
            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform
              motion-safe:group-hover:translate-x-1"
            />
          </Link>

          <a
            href={getWhatsAppUrl(service.message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Inquire about ${service.title} on WhatsApp`}
            className="flex size-11 shrink-0
            items-center justify-center
            rounded-xl border border-primary/15
            bg-primary-light text-primary
            transition-colors
            hover:bg-primary hover:text-white"
          >
            <MessageCircle size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
