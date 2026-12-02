import { Plus } from "lucide-react";

import { serviceFaqs } from "@/data/services";
import WhatsAppCTA from "@/components/ui/WhatsAppCTA";

export default function ServiceFAQ() {
  return (
    <section
      aria-labelledby="service-faq-heading"
      className="section-padding bg-surface"
    >
      <div className="site-container">
        <div
          className="grid gap-12
          lg:grid-cols-[0.75fr_1.25fr]
          lg:gap-20"
        >
          {/* Introduction */}

          <div>
            <span className="section-label">Your Questions Answered</span>

            <h2 id="service-faq-heading" className="section-heading">
              Air conditioning
              <span className="block text-primary">service FAQs.</span>
            </h2>

            <p className="section-description mt-5">
              Learn more about our AC installation, maintenance, repair and
              relocation services in Sri Lanka.
            </p>

            <WhatsAppCTA
              className="mt-7"
              message="Hello, I have a question about your air conditioning services."
            >
              Ask Our Team
            </WhatsAppCTA>
          </div>

          {/* Native HTML accordions */}

          <div className="space-y-3">
            {serviceFaqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group overflow-hidden
                rounded-xl border border-slate-200
                bg-white transition-colors
                open:border-primary/25"
              >
                <summary
                  className="flex cursor-pointer
                  items-center justify-between
                  gap-4 p-5 text-sm font-semibold
                  text-secondary sm:text-base"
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
