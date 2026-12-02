import {
  MessageCircle,
  ClipboardCheck,
  Wrench,
  CheckCircle2,
} from "lucide-react";

import { serviceProcess } from "@/data/home";

const icons = [MessageCircle, ClipboardCheck, Wrench, CheckCircle2];

export default function ProcessSection() {
  return (
    <section aria-labelledby="process-heading" className="section-padding">
      <div className="site-container">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="section-label">How It Works</span>

          <h2 id="process-heading" className="section-heading">
            Your comfort.
            <span className="text-primary"> Our process.</span>
          </h2>

          <p className="section-description mt-5">
            A straightforward approach to booking and completing your air
            conditioning service.
          </p>
        </div>

        <ol
          className="grid gap-6 sm:grid-cols-2
          lg:grid-cols-4"
        >
          {serviceProcess.map((item, index) => {
            const Icon = icons[index];

            return (
              <li
                key={item.number}
                className="group relative overflow-hidden
                rounded-2xl border border-slate-200
                p-6 transition-all duration-300
                hover:border-primary/30
                hover:bg-surface"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4
                  text-5xl font-bold text-slate-100
                  transition-colors
                  group-hover:text-primary/10"
                >
                  {item.number}
                </span>

                <div
                  className="relative flex size-14
                  items-center justify-center
                  rounded-xl bg-primary-light
                  text-primary"
                >
                  <Icon size={26} aria-hidden="true" />
                </div>

                <h3
                  className="relative mt-6
                  text-lg font-bold text-secondary"
                >
                  {item.title}
                </h3>

                <p
                  className="relative mt-3
                  text-sm leading-7 text-slate-600"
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
