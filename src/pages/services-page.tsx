import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { services } from "@/data/services";

export function ServicesPage() {
  return (
    <>
      <PageHero
        className="services-page-hero"
        eyebrow="Services"
        title={
          <>
            Built with
            <br />
            {" "}
            <em>clear direction</em>
          </>
        }
        intro="Start with a focused portfolio foundation, shape a more personal direction, or bring an existing website closer to launch."
        actions={
          <div className="page-hero-actions__row">
            <ButtonLink to="/brief">Start a project</ButtonLink>
            <ButtonLink to="/products" tone="outline">Explore RandFolio</ButtonLink>
          </div>
        }
        aside={
          <div className="service-hero-map">
            <div className="service-hero-map__intro">
              <span>Ways to work together</span>
              <p>Start with the level of direction your website actually needs.</p>
            </div>
            {[
              ["01", "Template setup", "Make RandFolio feel like yours"],
              ["02", "Custom website", "Shape a clearer digital presence"],
              ["03", "Website strategy", "Turn scattered ideas into a useful plan"],
            ].map(([number, title, description]) => (
              <div className="service-hero-map__item" data-hero-reveal key={number}>
                <span>{number}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{description}</p>
                </div>
                <ArrowRight aria-hidden="true" size={16} />
              </div>
            ))}
          </div>
        }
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
        <ButtonLink to="/brief" tone="paper" reveal>
          Share your project
        </ButtonLink>
      </section>
    </>
  );
}
