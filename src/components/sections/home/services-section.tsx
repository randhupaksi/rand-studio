import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionIntro } from "@/components/ui/section-intro";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="services-home section-pad">
      <SectionIntro
        index="02"
        eyebrow="Ways to work together"
        invert
        title={
          <>
            Start where you are
            <br />
            <em>Build what you need</em>
          </>
        }
        copy="A focused set of services for turning raw material into a useful, memorable online presence."
      />
      <div className="service-rows">
        {services.slice(0, 3).map((service) => (
          <Link
            to="/services"
            className={`service-row accent-${service.accent}`}
            key={service.title}
            data-reveal
          >
            <span>{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.summary}</p>
            <ArrowRight size={22} />
          </Link>
        ))}
      </div>
      <ButtonLink to="/services" tone="paper" reveal>
        See every service
      </ButtonLink>
    </section>
  );
}
