import Link from "next/link";

import { MapPin, ArrowUpRight } from "lucide-react";

import { serviceAreas, serviceAreaDescription } from "@/constants/business";

import WhatsAppCTA from "@/components/ui/WhatsAppCTA";

export default function ServiceAreasSection() {
  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-label">Our Service Coverage</span>

          <h2 id="service-areas-heading" className="section-heading">
            Bringing comfort
            <span className="block text-primary">closer to you.</span>
          </h2>

          <p className="section-description mt-5">{serviceAreaDescription}</p>
        </div>

        <ul
          className="mx-auto mt-10 flex max-w-4xl
          flex-wrap justify-center gap-3"
        >
          {serviceAreas.map((area) => (
            <li
              key={area}
              className="group flex items-center
              gap-3 rounded-xl border
              border-slate-200 bg-white
              px-5 py-4 text-sm font-medium
              text-secondary transition-all
              duration-300 hover:border-primary/30
              hover:shadow-md
              motion-safe:hover:-translate-y-1"
            >
              <MapPin
                size={19}
                className="shrink-0 text-primary"
                aria-hidden="true"
              />

              {area}
            </li>
          ))}
        </ul>

        <div
          className="mx-auto mt-12 max-w-4xl
          border-t border-slate-200 pt-10
          text-center"
        >
          <h3 className="text-xl font-bold text-secondary">
            Your location isn't listed?
          </h3>

          <p
            className="mx-auto mt-3 max-w-xl
            text-sm leading-7 text-slate-600"
          >
            Contact our team to discuss your air conditioning requirements and
            confirm service availability at your location.
          </p>

          <div
            className="mt-6 flex flex-wrap
            justify-center gap-3"
          >
            <WhatsAppCTA message="Hello EREngineers, I would like to check whether your air conditioning services are available at my location.">
              Check Availability
            </WhatsAppCTA>

            <Link href="/contact" className="btn-outline">
              Contact Us
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
