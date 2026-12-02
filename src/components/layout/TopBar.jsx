import { Phone, Mail, MapPin, Clock3 } from "lucide-react";

import { business } from "@/constants/business";

export default function TopBar() {
  return (
    <div className="bg-secondary text-white">
      <div
        className="site-container flex min-h-10
        items-center justify-center gap-6
        text-xs lg:justify-between"
      >
        <div className="hidden items-center gap-5 lg:flex">
          <span className="flex items-center gap-2">
            <MapPin size={14} className="text-accent" aria-hidden="true" />

            {business.address}
          </span>

          <span className="hidden items-center gap-2 xl:flex">
            <Clock3 size={14} className="text-accent" aria-hidden="true" />

            {business.openingHours}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={`mailto:${business.email}`}
            className="hidden items-center gap-2
            transition-colors hover:text-accent md:flex"
          >
            <Mail size={14} className="text-accent" aria-hidden="true" />

            {business.email}
          </a>

          <a
            href={`tel:${business.phone}`}
            className="flex items-center gap-2
            font-medium transition-colors
            hover:text-accent"
          >
            <Phone size={14} className="text-accent" aria-hidden="true" />

            {business.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
