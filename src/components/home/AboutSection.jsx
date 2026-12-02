import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ShieldCheck,
  Settings2,
  Building2,
  Headphones,
} from "lucide-react";
import { business } from "@/constants/business";

const features = [
  {
    title: "Professional AC Solutions",
    description:
      "Installation, maintenance and repair tailored to your cooling requirements.",
    icon: ShieldCheck,
  },
  {
    title: "Preventive Maintenance",
    description:
      "Routine servicing designed to support reliable air conditioner performance.",
    icon: Settings2,
  },
  {
    title: "Residential & Commercial",
    description:
      "Air conditioning solutions for homes, offices and business environments.",
    icon: Building2,
  },
  {
    title: "Direct Customer Support",
    description:
      "Discuss your requirements with our team through WhatsApp or telephone.",
    icon: Headphones,
  },
];

export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <div
          className="grid items-center gap-12
          lg:grid-cols-2 lg:gap-20"
        >
          <div className="relative">
            <div
              className="relative aspect-[4/4.3]
              overflow-hidden rounded-3xl
              bg-slate-200"
            >
              <Image
                src="/images/erengineers-ac-technician-servicing-equipment.webp"
                alt="Air conditioning technician with refrigeration and servicing equipment"
                fill
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            <div
              className="absolute right-4 bottom-4
              max-w-[230px] rounded-2xl
              bg-primary p-5 text-white shadow-xl
              sm:right-7 sm:bottom-7"
            >
              <p
                className="text-xs font-semibold
                tracking-widest text-accent uppercase"
              >
                EREngineers
              </p>

              <p className="mt-2 text-2xl font-bold">
                Engineering everyday comfort.
              </p>
            </div>
          </div>

          <div>
            <span className="section-label">About EREngineers</span>

            <h2 className="section-heading">
              Engineering your comfort.
              <span className="block text-primary">
                Since {business.foundedYear}.
              </span>
            </h2>

            <p className="section-description mt-5">
              Established in {business.foundedYear}, EREngineers brings more
              than two decades of industry experience to professional air
              conditioning installation, maintenance, repair and rental services
              for homes and businesses in Sri Lanka.
            </p>

            <p
              className="mt-4 text-base
              leading-8 text-slate-600"
            >
              Our approach focuses on understanding your cooling needs,
              recommending suitable solutions and providing practical air
              conditioning services throughout the life of your system.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.title} className="flex items-start gap-3">
                    <div
                      className="flex size-10 shrink-0
                      items-center justify-center
                      rounded-lg bg-white text-primary"
                    >
                      <Icon size={21} aria-hidden="true" />
                    </div>

                    <div>
                      <h3
                        className="text-sm font-bold
                        text-secondary"
                      >
                        {feature.title}
                      </h3>

                      <p
                        className="mt-2 text-sm
                        leading-6 text-slate-600"
                      >
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link href="/about" className="btn-primary mt-9">
              Discover EREngineers
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
