import { House, Building2, CheckCircle2, MessageCircle } from "lucide-react";

import { customerTypes } from "@/data/services";
import { getWhatsAppUrl } from "@/constants/business";

const icons = {
  residential: House,
  commercial: Building2,
};

export default function CustomerTypes() {
  return (
    <section
      aria-labelledby="customer-types-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <div className="mb-12 max-w-3xl">
          <span className="section-label">Who We Serve</span>

          <h2 id="customer-types-heading" className="section-heading">
            Air conditioning services for
            <span className="block text-primary">homes and businesses.</span>
          </h2>

          <p className="section-description mt-5">
            Different spaces have different cooling requirements. Our services
            are designed around the type of property, equipment and operating
            conditions.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {customerTypes.map((customer) => {
            const Icon = icons[customer.id];

            return (
              <article
                key={customer.id}
                className="rounded-3xl border
                border-slate-200 bg-white
                p-7 transition-shadow
                hover:shadow-lg md:p-10"
              >
                <div
                  className="flex size-16 items-center
                  justify-center rounded-2xl
                  bg-primary-light text-primary"
                >
                  <Icon size={32} aria-hidden="true" />
                </div>

                <h3
                  className="mt-6 text-2xl
                  font-bold tracking-tight
                  text-secondary"
                >
                  {customer.title}
                </h3>

                <p
                  className="mt-4 text-base
                  leading-8 text-slate-600"
                >
                  {customer.description}
                </p>

                <ul className="mt-6 space-y-4">
                  {customer.applications.map((item) => (
                    <li
                      key={item}
                      className="flex items-center
                      gap-3 text-sm text-slate-600"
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

                <a
                  href={getWhatsAppUrl(
                    `Hello, I would like to inquire about ${customer.title.toLowerCase()} services.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline mt-8"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Discuss Your Requirements
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
