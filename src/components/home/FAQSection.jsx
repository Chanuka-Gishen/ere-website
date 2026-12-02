import { Plus, Phone } from "lucide-react";

import { homeFaqs } from "@/data/home";
import { business } from "@/constants/business";

import WhatsAppCTA from "@/components/ui/WhatsAppCTA";

export default function FAQSection() {
  return (
    <section aria-labelledby="faq-heading" className="section-padding bg-white">
      <div className="site-container">
        <div
          className="grid gap-12
          lg:grid-cols-[0.75fr_1.25fr]
          lg:gap-20"
        >
          <div>
            <span className="section-label">Frequently Asked Questions</span>

            <h2 id="faq-heading" className="section-heading">
              Everything you need
              <span className="block text-primary">to know.</span>
            </h2>

            <p className="section-description mt-5">
              Find answers to common questions about AC servicing, installation,
              repairs and air conditioner rentals in Sri Lanka.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppCTA>Ask Us a Question</WhatsAppCTA>

              <a href={`tel:${business.phone}`} className="btn-outline">
                <Phone size={17} aria-hidden="true" />
                Call Us
              </a>
            </div>
          </div>

          <div className="space-y-3">
            {homeFaqs.map((faq, index) => (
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
                  list-none items-center
                  justify-between gap-4
                  p-5 text-sm font-semibold
                  text-secondary sm:text-base
                  [&::-webkit-details-marker]:hidden"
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
                      duration-300
                      group-open:rotate-45"
                    />
                  </span>
                </summary>

                <div className="px-5 pb-5">
                  <p
                    className="text-sm
                    leading-7 text-slate-600"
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
