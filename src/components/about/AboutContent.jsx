import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  CheckCircle2,
  Target,
  Eye,
  History,
  Wrench,
  ShieldCheck,
  Handshake,
  Snowflake,
  ClipboardCheck,
  Building2,
} from "lucide-react";

import Reveal from "@/components/animations/Reveal";

import { business } from "@/constants/business";
import { aboutData } from "@/data/about";
import { services } from "@/data/services";

const valueIcons = {
  history: History,
  wrench: Wrench,
  shield: ShieldCheck,
  handshake: Handshake,
  snowflake: Snowflake,
  clipboard: ClipboardCheck,
};

export function AboutStatistics() {
  return (
    <section aria-label="Company experience" className="bg-primary text-white">
      <div className="site-container">
        <div
          className="grid divide-y divide-white/15
          sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {aboutData.statistics.map((stat) => (
            <div
              key={stat.label}
              className="px-5 py-7 text-center
              md:py-10"
            >
              <p
                className="text-4xl font-bold
                tracking-tight md:text-5xl"
              >
                {stat.value}
              </p>

              <p className="mt-3 text-sm font-semibold">{stat.label}</p>

              <p className="mt-1 text-xs text-blue-100">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutStory() {
  const { story } = aboutData;

  return (
    <section
      aria-labelledby="about-story-heading"
      className="section-padding bg-white"
    >
      <div className="site-container">
        <div
          className="grid items-center gap-12
          lg:grid-cols-2 lg:gap-20"
        >
          {/* Company photography */}

          <Reveal className="relative">
            <div
              aria-hidden="true"
              className="absolute -top-3 -left-3
              hidden size-40 rounded-3xl
              border-2 border-primary/20
              lg:block"
            />

            <div
              className="group relative aspect-[4/4.5]
              overflow-hidden rounded-3xl
              bg-surface"
            >
              <Image
                src={story.image}
                alt={story.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover
                transition-transform duration-700
                motion-safe:group-hover:scale-105"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0
                bg-linear-to-t from-secondary/45
                to-transparent"
              />
            </div>

            {/* Established badge */}

            <div
              className="absolute right-4 bottom-4
              rounded-2xl bg-white px-6 py-5
              shadow-xl sm:right-6 sm:bottom-6"
            >
              <p
                className="text-xs font-semibold
                uppercase tracking-widest
                text-primary"
              >
                Established
              </p>

              <p
                className="mt-2 text-4xl
                font-bold tracking-tight
                text-secondary"
              >
                {business.foundedYear}
              </p>

              <p className="mt-1 text-xs text-muted">Sri Lanka</p>
            </div>
          </Reveal>

          {/* Company history */}

          <Reveal delay={0.1}>
            <span className="section-label">{story.label}</span>

            <h2 id="about-story-heading" className="section-heading">
              {story.title}

              <span className="block text-primary">{story.highlight}</span>
            </h2>

            <div
              className="mt-6 space-y-5
              text-sm leading-8
              text-slate-600 md:text-base"
            >
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <Link href="/services" className="btn-primary mt-8">
              Explore Our Services
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function MissionVision() {
  const items = [
    {
      ...aboutData.mission,
      Icon: Target,
      number: "01",
    },
    {
      ...aboutData.vision,
      Icon: Eye,
      number: "02",
    },
  ];

  return (
    <section
      aria-labelledby="mission-vision-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <div
          className="mx-auto mb-12
          max-w-3xl text-center"
        >
          <span className="section-label">Our Direction</span>

          <h2 id="mission-vision-heading" className="section-heading">
            Built around purpose.
            <span className="block text-primary">Focused on the future.</span>
          </h2>

          <p className="section-description mt-5">
            Our mission and vision guide how we approach our services, customer
            relationships and future development.
          </p>
        </div>

        <div
          className="grid auto-rows-fr
          items-stretch gap-6 md:grid-cols-2"
        >
          {items.map((item, index) => {
            const Icon = item.Icon;

            return (
              <Reveal key={item.title} delay={index * 0.1} className="h-full">
                <article
                  className="group relative flex
                  h-full flex-col overflow-hidden
                  rounded-3xl border border-slate-200
                  bg-white p-8 transition-all
                  duration-300 hover:shadow-xl
                  lg:p-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-6 right-6
                    text-6xl font-bold text-slate-100"
                  >
                    {item.number}
                  </span>

                  <div
                    className="relative flex size-16
                    shrink-0 items-center
                    justify-center rounded-2xl
                    bg-primary-light text-primary
                    transition-colors
                    group-hover:bg-primary
                    group-hover:text-white"
                  >
                    <Icon size={32} aria-hidden="true" />
                  </div>

                  <h3
                    className="mt-7 text-3xl
                    font-bold tracking-tight
                    text-secondary"
                  >
                    {item.title}
                  </h3>

                  <p
                    className="mt-5 flex-1 text-base
                    leading-8 text-slate-600"
                  >
                    {item.description}
                  </p>

                  <ul
                    className="mt-7 space-y-4
                    border-t border-slate-100 pt-6"
                  >
                    {item.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start
                        gap-3 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0
                          text-primary"
                          aria-hidden="true"
                        />

                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutValues() {
  return (
    <section
      aria-labelledby="about-values-heading"
      className="section-padding bg-white"
    >
      <div className="site-container">
        <div className="mb-12 max-w-3xl">
          <span className="section-label">What Defines Us</span>

          <h2 id="about-values-heading" className="section-heading">
            Experience. Expertise.
            <span className="block text-primary">Commitment.</span>
          </h2>

          <p className="section-description mt-5">
            The principles that shape our approach to air conditioning services
            and customer relationships.
          </p>
        </div>

        <div
          className="grid auto-rows-fr
          items-stretch gap-5
          sm:grid-cols-2 lg:grid-cols-3"
        >
          {aboutData.values.map((value, index) => {
            const Icon = valueIcons[value.icon] || Snowflake;

            return (
              <Reveal
                key={value.title}
                delay={(index % 3) * 0.08}
                className="h-full"
              >
                <article
                  className="group relative flex
                  h-full flex-col overflow-hidden
                  rounded-2xl border border-slate-200
                  bg-white p-7 transition-all
                  duration-500
                  hover:border-primary/25
                  hover:shadow-xl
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
                    className="relative flex size-14
                    shrink-0 items-center
                    justify-center rounded-2xl
                    bg-primary-light text-primary
                    transition-colors
                    group-hover:bg-primary
                    group-hover:text-white"
                  >
                    <Icon size={28} aria-hidden="true" />
                  </div>

                  <h3
                    className="mt-6 text-xl
                    font-bold tracking-tight
                    text-secondary"
                  >
                    {value.title}
                  </h3>

                  <p
                    className="mt-4 flex-1 text-sm
                    leading-7 text-slate-600"
                  >
                    {value.description}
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

export function AboutExpertise() {
  return (
    <section
      aria-labelledby="about-expertise-heading"
      className="section-padding bg-secondary
      text-white"
    >
      <div className="site-container">
        <div
          className="grid items-center gap-12
          lg:grid-cols-[0.9fr_1.1fr]
          lg:gap-20"
        >
          <div>
            <span
              className="text-xs font-semibold
              uppercase tracking-[0.18em]
              text-accent"
            >
              Our Expertise
            </span>

            <h2
              id="about-expertise-heading"
              className="mt-5 text-3xl
              leading-tight font-bold
              tracking-tight md:text-5xl"
            >
              Complete air conditioning
              <span className="block text-accent">expertise.</span>
            </h2>

            <p
              className="mt-6 text-base
              leading-8 text-slate-300"
            >
              We provide a comprehensive range of air conditioning services to
              support homes, offices, commercial properties and temporary
              spaces.
            </p>

            <p
              className="mt-4 text-sm
              leading-7 text-slate-300"
            >
              Our experience since {business.foundedYear} helps inform our
              approach to installation, maintenance and equipment-related
              challenges.
            </p>

            <Link
              href="/services"
              className="mt-7 inline-flex min-h-12
              items-center justify-center gap-3
              rounded-xl bg-white px-6 py-3.5
              text-sm font-semibold text-primary
              transition-colors hover:bg-accent"
            >
              View All Services
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-3">
            {services.map((service, index) => (
              <Link
                key={service.id}
                href={service.href}
                className="group flex items-center
                gap-4 rounded-2xl border
                border-white/10 bg-white/5
                p-4 transition-all duration-300
                hover:border-white/25
                hover:bg-white/10 sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0
                  items-center justify-center
                  rounded-xl bg-white/10
                  text-sm font-semibold text-accent"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1">
                  <h3
                    className="text-sm font-semibold
                    sm:text-base"
                  >
                    {service.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-300">Explore Service</p>
                </div>

                <ArrowUpRight
                  size={20}
                  className="shrink-0 text-accent
                  transition-transform
                  motion-safe:group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutCommitment() {
  return (
    <section
      aria-labelledby="commitment-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <div
          className="grid items-center gap-12
          lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <span className="section-label">Our Commitment</span>

            <h2 id="commitment-heading" className="section-heading">
              More than just
              <span className="block text-primary">air conditioning.</span>
            </h2>

            <p className="section-description mt-5">
              We believe professional air conditioning services should combine
              technical knowledge with clear communication and an understanding
              of individual customer needs.
            </p>

            <div
              className="mt-8 divide-y
              divide-slate-200"
            >
              {aboutData.commitment.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start
                  gap-4 py-5"
                >
                  <CheckCircle2
                    size={23}
                    className="mt-0.5 shrink-0
                    text-primary"
                    aria-hidden="true"
                  />

                  <div>
                    <h3
                      className="font-bold
                      text-secondary"
                    >
                      {item.title}
                    </h3>

                    <p
                      className="mt-2 text-sm
                      leading-7 text-slate-600"
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Reveal className="relative">
            <div
              className="relative aspect-[4/4.5]
              overflow-hidden rounded-3xl
              bg-slate-200"
            >
              <Image
                src="/images/services/erengineers-outdoor-ac-inspection.webp"
                alt="Air conditioning technician inspecting cooling equipment"
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0
                bg-linear-to-t from-secondary/80
                via-transparent to-transparent"
              />

              <div
                className="absolute right-6
                bottom-6 left-6 text-white"
              >
                <div className="flex items-center gap-2">
                  <Building2
                    size={19}
                    className="text-accent"
                    aria-hidden="true"
                  />

                  <span
                    className="text-xs font-medium
                    tracking-widest uppercase"
                  >
                    Moratuwa, Sri Lanka
                  </span>
                </div>

                <p
                  className="mt-3 text-2xl
                  font-bold tracking-tight
                  sm:text-3xl"
                >
                  Engineering your comfort since {business.foundedYear}.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
