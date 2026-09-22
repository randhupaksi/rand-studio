import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { services } from "@/data/services";

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Support shaped around
            <br />
            <em>the next useful step</em>
          </>
        }
        intro="From a focused template setup to a custom website, each engagement begins with clarity about what the site needs to do."
        aside="Scope, ownership, revisions, timing, and launch support are agreed before production begins."
      />
      <section className="service-catalog section-pad paper-section">
        {services.map((service) => (
          <article
            className={`service-detail accent-${service.accent}`}
            key={service.title}
            data-reveal
          >
            <div className="service-title">
              <span>{service.number}</span>
              <h2>{service.title}</h2>
              <p>{service.summary}</p>
            </div>
            <div className="service-fit">
              <span>Best for</span>
              <p>{service.bestFor}</p>
            </div>
            <ul>
              {service.includes.map((item) => (
                <li key={item}>
                  <Check size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <section className="scope-note section-pad violet-section">
        <SectionIntro
          eyebrow="Clear before committed"
          invert
          title={
            <>
              A recommendation first
              <br />
              <em>A proposal second</em>
            </>
          }
          copy="Pricing follows the real scope rather than a vague promise. Your brief helps identify the smallest useful engagement."
        />
        <ButtonLink to="/brief" tone="paper">
          Share your project
        </ButtonLink>
      </section>
    </>
  );
}
