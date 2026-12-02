import Link from "next/link";

import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Navigation,
  ArrowUpRight,
  Snowflake,
  Settings2,
  Wrench,
  Truck,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

import Reveal from "@/components/animations/Reveal";

import {
  business,
  getWhatsAppUrl,
  serviceAreas,
  serviceAreaDescription,
} from "@/constants/business";

import { getGoogleMapsUrl, getGoogleDirectionsUrl } from "@/lib/maps";

import { services } from "@/data/services";

const serviceIcons = {
  maintenance: Settings2,
  installation: Snowflake,
  repair: Wrench,
  relocation: Truck,
  rental: CalendarDays,
};

export function ContactMethods() {
  const methods = [
    {
      title: "Call Us",
      Icon: Phone,
      value: business.phoneDisplay,
      description:
        "Speak with our team about your equipment and service requirements.",
      href: `tel:${business.phone}`,
      action: "Call Now",
      newTab: false,
    },
    {
      title: "WhatsApp",
      Icon: MessageCircle,
      value: business.phoneDisplay,
      description:
        "Send your AC details, photographs, location and preferred appointment date.",
      href: getWhatsAppUrl(),
      action: "Start a Conversation",
      newTab: true,
    },
    {
      title: "Email Us",
      Icon: Mail,
      value: business.email,
      description:
        "Send detailed service enquiries, commercial requirements or business correspondence.",
      href: `mailto:${business.email}`,
      action: "Send an Email",
      newTab: false,
    },
    {
      title: "Business Location",
      Icon: MapPin,
      value: business.address,
      description:
        "Find our business location and contact us before arranging a visit.",
      href: getGoogleMapsUrl(),
      action: "Find on Google Maps",
      newTab: true,
    },
  ];

  return (
    <section
      id="contact-details"
      aria-labelledby="contact-methods-heading"
      className="section-padding bg-white"
    >
      <div className="site-container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="section-label">Get in Touch</span>

          <h2 id="contact-methods-heading" className="section-heading">
            Choose how to
            <span className="block text-primary">reach us.</span>
          </h2>

          <p className="section-description mt-5">
            Contact EREngineers directly through your preferred communication
            method.
          </p>
        </div>

        <div
          className="grid auto-rows-fr
          items-stretch gap-5
          sm:grid-cols-2 xl:grid-cols-4"
        >
          {methods.map((method, index) => {
            const Icon = method.Icon;

            return (
              <Reveal
                key={method.title}
                delay={index * 0.08}
                className="h-full min-w-0"
              >
                <article
                  className="group flex h-full
                  min-w-0 flex-col rounded-2xl
                  border border-slate-200
                  bg-white p-6
                  transition-all duration-300
                  hover:border-primary/25
                  hover:shadow-xl"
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
                    className="mt-6 text-xl
                    font-bold text-secondary"
                  >
                    {method.title}
                  </h3>

                  <p
                    className="mt-3 break-all
                    text-sm font-semibold text-primary"
                  >
                    {method.value}
                  </p>

                  <p
                    className="mt-4 flex-1 text-sm
                    leading-7 text-slate-600"
                  >
                    {method.description}
                  </p>

                  <a
                    href={method.href}
                    target={method.newTab ? "_blank" : undefined}
                    rel={method.newTab ? "noopener noreferrer" : undefined}
                    className="mt-6 inline-flex
                    items-center justify-between
                    gap-2 border-t border-slate-100
                    pt-5 text-sm font-semibold
                    text-primary
                    hover:text-primary-dark"
                  >
                    {method.action}

                    <ArrowUpRight
                      size={18}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServiceEnquiries() {
  const enquiryOptions = [
    ...services,
    {
      id: "general",
      title: "General Enquiries",
      description:
        "Other questions, business enquiries and technical assistance.",
      message: "Hello EREngineers, I would like to make a general enquiry.",
    },
  ];

  return (
    <section
      aria-labelledby="enquiry-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <div
          className="grid items-start gap-10
          lg:grid-cols-[0.75fr_1.25fr]
          lg:gap-16"
        >
          <div>
            <span className="section-label">Service Enquiries</span>

            <h2 id="enquiry-heading" className="section-heading">
              How can we
              <span className="block text-primary">help you?</span>
            </h2>

            <p className="section-description mt-5">
              Select the air conditioning service you require to start a
              conversation with our team on WhatsApp.
            </p>

            <Link href="/services" className="btn-outline mt-7">
              Explore All Services
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div
            className="grid auto-rows-fr
            items-stretch gap-4 sm:grid-cols-2"
          >
            {enquiryOptions.map((service) => {
              const Icon = serviceIcons[service.id] || MessageCircle;

              return (
                <a
                  key={service.id}
                  href={getWhatsAppUrl(service.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${service.title} on WhatsApp`}
                  className="group flex h-full
                  items-start gap-4 rounded-2xl
                  border border-slate-200
                  bg-white p-5
                  transition-all duration-300
                  hover:border-primary/25
                  hover:shadow-md
                  motion-safe:hover:-translate-y-1"
                >
                  <div
                    className="flex size-11 shrink-0
                    items-center justify-center
                    rounded-xl bg-primary-light
                    text-primary transition-colors
                    group-hover:bg-primary
                    group-hover:text-white"
                  >
                    <Icon size={23} aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3
                      className="text-sm font-bold
                      leading-6 text-secondary"
                    >
                      {service.title}
                    </h3>

                    <p className="mt-2 text-xs font-medium text-primary">
                      Enquire on WhatsApp
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="mt-1 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactLocation() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="section-padding bg-white"
    >
      <div className="site-container">
        <div
          className="grid items-stretch gap-8
          lg:grid-cols-[0.8fr_1.2fr]
          lg:gap-12"
        >
          <div
            className="flex flex-col justify-center
            rounded-3xl border border-slate-200
            p-7 sm:p-10"
          >
            <span className="section-label">Our Location</span>

            <h2 id="location-heading" className="section-heading">
              Find EREngineers.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Based in Moratuwa, providing professional air conditioning
              services to residential and commercial customers.
            </p>

            <div className="mt-7 divide-y divide-slate-200">
              <div className="flex items-start gap-4 py-5">
                <MapPin
                  size={23}
                  className="shrink-0 text-primary"
                  aria-hidden="true"
                />

                <div>
                  <h3 className="font-semibold text-secondary">
                    Business Address
                  </h3>

                  <address
                    className="mt-2 text-sm
                    leading-7 not-italic text-slate-600"
                  >
                    {business.name}
                    <br />
                    {business.address}
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Clock
                  size={23}
                  className="shrink-0 text-primary"
                  aria-hidden="true"
                />

                <div>
                  <h3 className="font-semibold text-secondary">
                    Operating Hours
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {business.openingHours}
                  </p>

                  <p className="mt-2 text-xs leading-5 text-muted">
                    Contact us to confirm availability before arranging a visit.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Phone
                  size={23}
                  className="shrink-0 text-primary"
                  aria-hidden="true"
                />

                <div>
                  <h3 className="font-semibold text-secondary">Telephone</h3>

                  <a
                    href={`tel:${business.phone}`}
                    className="mt-2 block text-sm
                    text-slate-600 hover:text-primary"
                  >
                    {business.phoneDisplay}
                  </a>

                  <a
                    href={`tel:${business.secondaryPhone}`}
                    className="mt-2 block text-sm
                    text-slate-600 hover:text-primary"
                  >
                    {business.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={
                business.googleMapsPlaceId
                  ? getGoogleDirectionsUrl()
                  : getGoogleMapsUrl()
              }
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-5 w-full"
            >
              <Navigation size={18} aria-hidden="true" />

              {business.googleMapsPlaceId
                ? "Get Directions"
                : "Find on Google Maps"}
            </a>
          </div>

          <div
            className="relative min-h-[350px]
            overflow-hidden rounded-3xl
            border border-slate-200 bg-surface"
          >
            {business.googleMapsEmbedUrl ? (
              <iframe
                src={business.googleMapsEmbedUrl}
                title="EREngineers business location"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0
                h-full w-full border-0"
              />
            ) : (
              <div
                className="absolute inset-0 flex
                flex-col items-center justify-center
                bg-linear-to-br from-primary-light
                to-surface p-8 text-center"
              >
                <div
                  className="flex size-24 items-center
                  justify-center rounded-full
                  bg-white text-primary shadow-sm"
                >
                  <MapPin size={44} strokeWidth={1.5} aria-hidden="true" />
                </div>

                <h3
                  className="mt-6 text-2xl
                  font-bold text-secondary"
                >
                  EREngineers
                </h3>

                <p className="mt-3 text-sm text-slate-600">
                  {business.address}
                </p>

                <a
                  href={getGoogleMapsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline mt-6"
                >
                  Open Google Maps
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactServiceAreas() {
  const requirements = [
    "Your location and contact details",
    "Required air conditioning service",
    "AC brand, model and capacity",
    "Number of air conditioning units",
    "Photographs or details of the issue",
    "Preferred appointment or rental dates",
  ];

  return (
    <section
      aria-labelledby="contact-coverage-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <div
          className="grid items-stretch
          gap-6 lg:grid-cols-2"
        >
          <article
            className="flex h-full flex-col
            rounded-3xl border border-slate-200
            bg-white p-7 sm:p-10"
          >
            <span className="section-label">Service Coverage</span>

            <h2
              id="contact-coverage-heading"
              className="text-3xl font-bold
              tracking-tight text-secondary"
            >
              Air conditioning services across our service areas.
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600">
              {serviceAreaDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center
                  gap-2 rounded-xl bg-primary-light
                  px-4 py-3 text-sm
                  font-medium text-primary"
                >
                  <MapPin size={15} aria-hidden="true" />

                  {area}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-8">
              <a
                href={getWhatsAppUrl(
                  "Hello EREngineers, I would like to check whether your AC services are available at my location.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Check Service Availability
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article
            className="flex h-full flex-col
            rounded-3xl bg-secondary
            p-7 text-white sm:p-10"
          >
            <span
              className="text-xs font-semibold
              uppercase tracking-widest text-accent"
            >
              Before You Contact Us
            </span>

            <h2
              className="mt-4 text-3xl font-bold
              tracking-tight"
            >
              Help us understand your requirements.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-300">
              Sharing the relevant information helps our team understand your
              enquiry and discuss appropriate service arrangements.
            </p>

            <ul className="mt-7 space-y-4">
              {requirements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3
                  text-sm leading-6 text-slate-200"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />

                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-auto pt-7 text-xs leading-6 text-slate-400">
              You do not need to provide every detail to start a conversation
              with our team.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
