import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  CheckCircle2,
  Snowflake,
  LayoutGrid,
  Wind,
  Building2,
  ClipboardCheck,
  Ruler,
  Wrench,
  CircleCheck,
  Plus,
  Info,
  Droplets,
  Zap,
  Volume2,
  Search,
} from "lucide-react";

import { services } from "@/data/services";

import PageHero from "@/components/ui/PageHero";
import ContactBanner from "@/components/ui/ContactBanner";
import WhatsAppCTA from "@/components/ui/WhatsAppCTA";
import Reveal from "@/components/animations/Reveal";

const categoryIcons = {
  snowflake: Snowflake,
  grid: LayoutGrid,
  wind: Wind,
  building: Building2,
  wrench: Wrench,
  clipboard: ClipboardCheck,
  droplets: Droplets,
  zap: Zap,
  volume: Volume2,
  search: Search,
};

const processIcons = [ClipboardCheck, Ruler, Wrench, CircleCheck];

function ServiceIntroduction({ content }) {
  return (
    <section
      aria-labelledby="service-intro-heading"
      className="section-padding bg-white"
    >
      <div className="site-container">
        <div
          className="grid items-center gap-10
          lg:grid-cols-2 lg:gap-20"
        >
          <div className="group relative">
            <div
              className="relative aspect-[4/4]
              overflow-hidden rounded-3xl
              bg-surface sm:aspect-[5/4]
              lg:aspect-[4/4.3]"
            >
              <Image
                src={content.image}
                alt={content.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover transition-transform
                duration-700
                motion-safe:group-hover:scale-105"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0
                bg-linear-to-t from-secondary/30
                to-transparent"
              />
            </div>

            <div
              className="absolute right-5 bottom-5
              rounded-2xl bg-white p-4
              shadow-xl sm:p-5"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex size-11 items-center
                  justify-center rounded-xl
                  bg-primary-light text-primary"
                >
                  <Snowflake size={24} aria-hidden="true" />
                </div>

                <div>
                  <p className="text-sm font-bold text-secondary">
                    EREngineers
                  </p>

                  <p className="text-xs text-muted">Engineering Your Comfort</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="section-label">{content.label}</span>

            <h2 id="service-intro-heading" className="section-heading">
              {content.title}

              <span className="block text-primary">{content.highlight}</span>
            </h2>

            <p className="section-description mt-5">{content.description}</p>

            <p
              className="mt-4 text-base
              leading-8 text-slate-600"
            >
              {content.secondaryDescription}
            </p>

            <ul className="mt-7 grid gap-4">
              {content.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start
                  gap-3 text-sm text-slate-700"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />

                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCategories({ content }) {
  return (
    <section
      aria-labelledby="service-categories-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="section-label">{content.label}</span>

          <h2 id="service-categories-heading" className="section-heading">
            {content.title}
          </h2>

          <p className="section-description mt-5">{content.description}</p>
        </div>

        <div
          className="grid gap-5
          sm:grid-cols-2 lg:grid-cols-4"
        >
          {content.items.map((item, index) => {
            const Icon = categoryIcons[item.icon] || Snowflake;

            return (
              <Reveal
                key={item.title}
                delay={(index % 4) * 0.08}
                className="h-full"
              >
                <article
                  className="group relative flex h-full flex-col
    overflow-hidden rounded-2xl
    border border-slate-200 bg-white p-6
    transition-all duration-500
    hover:border-primary/25 hover:shadow-xl
    motion-safe:hover:-translate-y-1"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-5 right-5
      text-4xl font-bold text-slate-100"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div
                    className="relative flex size-14 shrink-0
      items-center justify-center
      rounded-2xl bg-primary-light
      text-primary transition-colors
      group-hover:bg-primary
      group-hover:text-white"
                  >
                    <Icon size={28} aria-hidden="true" />
                  </div>

                  <h3
                    className="mt-6 text-lg font-bold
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

function ServiceProcess({ content }) {
  return (
    <section
      aria-labelledby="detail-process-heading"
      className="section-padding bg-white"
    >
      <div className="site-container">
        <div className="mb-12 max-w-3xl">
          <span className="section-label">{content.label}</span>

          <h2 id="detail-process-heading" className="section-heading">
            {content.title}
          </h2>

          <p className="section-description mt-5">{content.description}</p>
        </div>

        <ol
          className="grid gap-8
          sm:grid-cols-2 lg:grid-cols-4"
        >
          {content.items.map((item, index) => {
            const Icon =
              categoryIcons[item.icon] ||
              processIcons[index % processIcons.length];

            return (
              <li
                key={item.title}
                className="group relative
                border-t-2 border-primary/15
                pt-7 transition-colors
                hover:border-primary"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="flex size-13
                    items-center justify-center
                    rounded-xl bg-primary-light
                    text-primary transition-colors
                    group-hover:bg-primary
                    group-hover:text-white"
                  >
                    <Icon size={25} aria-hidden="true" />
                  </div>

                  <span
                    className="text-sm font-semibold
                    tracking-widest text-primary"
                  >
                    STEP {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3
                  className="mt-6 text-lg
                  font-bold text-secondary"
                >
                  {item.title}
                </h3>

                <p
                  className="mt-3 text-sm
                  leading-7 text-slate-600"
                >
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

function ServicePricing({ content, message }) {
  return (
    <section
      aria-labelledby="service-pricing-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <div
          className="grid items-start gap-10
          lg:grid-cols-[0.85fr_1.15fr]
          lg:gap-16"
        >
          <div>
            <span className="section-label">{content.label}</span>

            <h2 id="service-pricing-heading" className="section-heading">
              {content.title}
            </h2>

            <p className="section-description mt-5">{content.description}</p>

            <WhatsAppCTA className="mt-7" message={message}>
              Ask About Pricing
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
                  Factors affecting the cost
                </h3>
              </div>

              <div className="divide-y divide-slate-100">
                {content.factors.map((factor, index) => (
                  <div
                    key={factor.title}
                    className="flex items-start gap-4
                    p-5 sm:p-6"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-9 shrink-0
                      items-center justify-center
                      rounded-lg bg-primary-light
                      text-xs font-bold text-primary"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h4
                        className="text-sm font-bold
                        text-secondary"
                      >
                        {factor.title}
                      </h4>

                      <p
                        className="mt-2 text-sm
                        leading-7 text-slate-600"
                      >
                        {factor.description}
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
                {content.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicePreparation({ content }) {
  return (
    <section aria-labelledby="preparation-heading" className="pt-16 md:pt-24">
      <div className="site-container">
        <div
          className="grid items-center gap-8
          rounded-3xl border border-slate-200
          bg-white p-7 sm:p-10
          lg:grid-cols-2 lg:p-12"
        >
          <div>
            <div
              className="mb-5 flex size-14
              items-center justify-center
              rounded-2xl bg-primary-light
              text-primary"
            >
              <ClipboardCheck size={29} aria-hidden="true" />
            </div>

            <h2
              id="preparation-heading"
              className="text-3xl font-bold
              tracking-tight text-secondary"
            >
              {content.title}
            </h2>

            <p className="section-description mt-4">{content.description}</p>
          </div>

          <ul className="grid gap-4">
            {content.items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3
                rounded-xl bg-surface
                px-4 py-3.5 text-sm
                font-medium text-slate-700"
              >
                <CheckCircle2
                  size={18}
                  className="shrink-0 text-primary"
                  aria-hidden="true"
                />

                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function DetailFAQ({ faqs, serviceName, message }) {
  return (
    <section
      aria-labelledby="detail-faq-heading"
      className="section-padding bg-white"
    >
      <div className="site-container">
        <div
          className="grid gap-12
          lg:grid-cols-[0.75fr_1.25fr]
          lg:gap-20"
        >
          <div>
            <span className="section-label">Frequently Asked Questions</span>

            <h2 id="detail-faq-heading" className="section-heading">
              {serviceName}
              <span className="block text-primary">FAQs.</span>
            </h2>

            <p className="section-description mt-5">
              Find answers to common questions about our services, costs,
              requirements and appointment arrangements.
            </p>

            <WhatsAppCTA className="mt-7" message={message}>
              Ask Our Team
            </WhatsAppCTA>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group overflow-hidden
                rounded-xl border border-slate-200
                bg-white transition-colors
                open:border-primary/25
                open:bg-surface"
              >
                <summary
                  className="flex cursor-pointer
                  items-center justify-between
                  gap-4 p-5 text-sm
                  font-semibold text-secondary
                  sm:text-base"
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
                  <p
                    className="text-sm leading-7
                    text-slate-600"
                  >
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

function RelatedServices({ currentService }) {
  const relatedServices = services.filter(
    (service) => service.id !== currentService,
  );

  return (
    <section
      aria-labelledby="related-services-heading"
      className="bg-surface py-12 md:py-16"
    >
      <div className="site-container">
        <div
          className="mb-8 flex flex-col
          items-start justify-between gap-5
          md:flex-row md:items-center"
        >
          <div>
            <span className="section-label">Explore Our Expertise</span>

            <h2
              id="related-services-heading"
              className="text-2xl font-bold
              tracking-tight text-secondary
              md:text-3xl"
            >
              Other air conditioning services
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Discover more cooling solutions for your home or business.
            </p>
          </div>

          <Link href="/services" className="btn-outline shrink-0">
            All Services
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div
          className="grid auto-rows-fr gap-4
          sm:grid-cols-2 lg:grid-cols-4"
        >
          {relatedServices.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="group flex h-full flex-col
              overflow-hidden rounded-2xl
              border border-slate-200 bg-white
              transition-all duration-300
              hover:border-primary/25
              hover:shadow-lg
              motion-safe:hover:-translate-y-1"
            >
              <div
                className="relative aspect-[16/10]
                overflow-hidden bg-slate-200"
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw,
                  (max-width: 1023px) 50vw, 25vw"
                  className="object-cover
                  transition-transform duration-700
                  motion-safe:group-hover:scale-105"
                />
              </div>

              <div
                className="flex flex-1 items-center
                justify-between gap-3 p-5"
              >
                <h3
                  className="text-sm font-semibold
                  text-secondary transition-colors
                  group-hover:text-primary"
                >
                  {service.title}
                </h3>

                <ArrowUpRight
                  size={19}
                  aria-hidden="true"
                  className="shrink-0 text-primary
                  transition-transform
                  motion-safe:group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServiceDetail({ data }) {
  return (
    <>
      <PageHero
        {...data.hero}
        breadcrumbs={[
          {
            name: "Services",
            path: "/services",
          },
          {
            name: data.name,
            path: data.path,
          },
        ]}
        whatsappMessage={data.whatsappMessage}
      />

      {data.introduction && <ServiceIntroduction content={data.introduction} />}

      {data.categories && <ServiceCategories content={data.categories} />}

      {data.process && <ServiceProcess content={data.process} />}

      {data.pricing && (
        <ServicePricing content={data.pricing} message={data.whatsappMessage} />
      )}

      {data.preparation && <ServicePreparation content={data.preparation} />}

      {data.faqs?.length > 0 && (
        <DetailFAQ
          faqs={data.faqs}
          serviceName={data.name}
          message={data.whatsappMessage}
        />
      )}

      <RelatedServices currentService={data.id} />

      {data.contact && (
        <ContactBanner
          title={data.contact.title}
          description={data.contact.description}
          message={data.whatsappMessage}
        />
      )}
    </>
  );
}
