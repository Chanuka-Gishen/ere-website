import { services } from "@/data/services";

import ServiceCard from "./ServiceCard";
import Reveal from "../animations/Reveal";

export default function ServiceGrid() {
  return (
    <section
      id="ac-services"
      aria-labelledby="service-grid-heading"
      className="section-padding bg-white"
    >
      <div className="site-container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="section-label">Our Air Conditioning Services</span>

          <h2 id="service-grid-heading" className="section-heading">
            Expertise for every
            <span className="block text-primary">cooling requirement.</span>
          </h2>

          <p className="section-description mt-5">
            Whether you need routine AC servicing, a new air conditioner
            installation, troubleshooting, relocation or temporary cooling,
            EREngineers provides practical air conditioning solutions for your
            needs.
          </p>
        </div>

        <div
          className="grid gap-6
          md:grid-cols-2 xl:grid-cols-3"
        >
          {services.map((service, index) => (
            <Reveal
              key={service.id}
              delay={(index % 3) * 0.08}
              className="h-full"
            >
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
