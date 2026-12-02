import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Settings2,
  Snowflake,
  Wrench,
  Truck,
} from "lucide-react";

import { homeServices } from "@/data/home";

const serviceIcons = {
  maintenance: Settings2,
  installation: Snowflake,
  repair: Wrench,
  relocation: Truck,
};

export default function ServicesSection() {
  const featuredServices = homeServices.filter((service) => service.image);

  const otherServices = homeServices.filter((service) => !service.image);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-padding bg-white"
    >
      <div className="site-container">
        <div
          className="mb-12 flex flex-col
          justify-between gap-6 lg:flex-row
          lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="section-label">Our Expertise</span>

            <h2 id="services-heading" className="section-heading">
              Complete air conditioning
              <span className="block text-primary">solutions.</span>
            </h2>

            <p className="section-description mt-5">
              From routine AC maintenance to new system installations,
              EREngineers provides professional air conditioning services for
              residential and commercial customers in Sri Lanka.
            </p>
          </div>

          <Link
            href="/services"
            className="btn-outline self-start lg:self-auto"
          >
            View All Services
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div
          className="grid gap-6
          sm:grid-cols-2 lg:grid-cols-3"
        >
          {featuredServices.map((service) => {
            const Icon = serviceIcons[service.icon];

            return (
              <article
                key={service.id}
                className="group flex flex-col
                overflow-hidden rounded-2xl
                border border-slate-200 bg-white
                transition-all duration-500
                hover:border-primary/25
                hover:shadow-xl
                motion-safe:hover:-translate-y-2"
              >
                <div
                  className="relative aspect-[16/11]
                  overflow-hidden bg-surface"
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw,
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
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div
                    className="mb-5 flex size-12
                    items-center justify-center
                    rounded-xl bg-primary-light
                    text-primary"
                  >
                    <Icon size={24} aria-hidden="true" />
                  </div>

                  <h3
                    className="text-xl font-bold
                    tracking-tight text-secondary"
                  >
                    {service.title}
                  </h3>

                  <p
                    className="mt-3 flex-1 text-sm
                    leading-7 text-slate-600"
                  >
                    {service.description}
                  </p>

                  <Link
                    href={service.href}
                    className="mt-6 inline-flex
                    items-center gap-2 text-sm
                    font-semibold text-primary
                    transition-colors
                    hover:text-primary-dark"
                  >
                    Explore {service.title}
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="transition-transform
                      motion-safe:group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 grid gap-5">
          {otherServices.map((service) => {
            const Icon = serviceIcons[service.icon];

            return (
              <article
                key={service.id}
                className="flex flex-col gap-5
                rounded-2xl border border-slate-200
                bg-surface p-6 md:flex-row
                md:items-center md:p-8"
              >
                <div
                  className="flex size-14 shrink-0
                  items-center justify-center
                  rounded-xl bg-white text-primary"
                >
                  <Icon size={28} aria-hidden="true" />
                </div>

                <div className="flex-1">
                  <h3
                    className="text-xl font-bold
                    text-secondary"
                  >
                    {service.title}
                  </h3>

                  <p
                    className="mt-2 text-sm
                    leading-7 text-slate-600"
                  >
                    {service.description}
                  </p>
                </div>

                <Link href={service.href} className="btn-outline shrink-0">
                  Explore Relocation
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
