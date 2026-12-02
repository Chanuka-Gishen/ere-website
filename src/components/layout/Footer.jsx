import Image from "next/image";
import Link from "next/link";

import {
  Phone,
  Mail,
  MapPin,
  Clock3,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import { business, navigation, getWhatsAppUrl } from "@/constants/business";

const serviceLinks = [
  {
    label: "AC Servicing & Maintenance",
    href: "/services/maintenance",
  },
  {
    label: "AC Installation",
    href: "/services/installation",
  },
  {
    label: "AC Repair Services",
    href: "/services/repair",
  },
  {
    label: "AC Rentals",
    href: "/rental",
  },
  {
    label: "AC Removal & Relocation",
    href: "/services/relocation",
  },
];

const footerLinkClass =
  "text-sm text-slate-300 transition-colors hover:text-accent";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="bg-secondary text-white">
      <div className="site-container py-14 md:py-20">
        <div
          className="grid gap-12 sm:grid-cols-2
          lg:grid-cols-[1.35fr_0.85fr_0.75fr_1.2fr]"
        >
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={business.logo}
                alt=""
                width={48}
                height={48}
                className="rounded-xl bg-white object-contain"
              />

              <div>
                <p className="text-xl font-bold tracking-tight">EREngineers</p>

                <p
                  className="text-[9px]
                  tracking-widest text-accent uppercase"
                >
                  Air Conditioning Solutions
                </p>
                <p
                  className="mt-4 text-xs font-semibold
  uppercase tracking-widest text-accent"
                >
                  Established in {business.foundedYear}
                </p>
              </div>
            </Link>

            <p
              className="mt-6 max-w-sm text-sm
              leading-7 text-slate-300"
            >
              Professional air conditioner servicing, installation, repairs and
              rental solutions for homes, businesses and events in Sri Lanka.
            </p>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center
              gap-2 text-sm font-semibold text-accent
              transition-colors hover:text-white"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Chat on WhatsApp
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Footer service navigation">
            <h2 className="mb-6 text-base font-bold">Our Services</h2>

            <ul className="space-y-4">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLinkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer company navigation">
            <h2 className="mb-6 text-base font-bold">Quick Links</h2>

            <ul className="space-y-4">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLinkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-6 text-base font-bold">Get in Touch</h2>

            <address
              className="space-y-5 text-sm
              leading-relaxed text-slate-300
              not-italic"
            >
              <div className="flex items-start gap-3">
                <MapPin
                  size={19}
                  className="mt-0.5 shrink-0 text-accent"
                  aria-hidden="true"
                />

                <span>{business.address}</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  size={19}
                  className="mt-0.5 shrink-0 text-accent"
                  aria-hidden="true"
                />

                <div className="space-y-1">
                  <a
                    href={`tel:${business.phone}`}
                    className="block hover:text-accent"
                  >
                    {business.phoneDisplay}
                  </a>

                  <a
                    href={`tel:${business.secondaryPhone}`}
                    className="block hover:text-accent"
                  >
                    {business.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  size={19}
                  className="mt-0.5 shrink-0 text-accent"
                  aria-hidden="true"
                />

                <a
                  href={`mailto:${business.email}`}
                  className="break-all hover:text-accent"
                >
                  {business.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock3
                  size={19}
                  className="mt-0.5 shrink-0 text-accent"
                  aria-hidden="true"
                />

                <span>{business.openingHours}</span>
              </div>
            </address>
          </div>
        </div>

        <div
          className="mt-14 flex flex-col gap-4
          border-t border-white/10 pt-7
          text-xs text-slate-400 md:flex-row
          md:items-center md:justify-between"
        >
          <p>© {year} EREngineers. All rights reserved.</p>

          <p>Professional Air Conditioning Solutions in Sri Lanka.</p>
        </div>
      </div>
    </footer>
  );
}
