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
            Built With
            <br />
            {" "}
            <em>Clear Direction</em>
          </>
        }
        intro="Mulai dari fondasi portfolio yang fokus, bentuk arah yang lebih personal, atau bawa website yang sudah ada lebih dekat ke launch."
        actions={
          <div className="page-hero-actions__row">
            <ButtonLink to="/brief">Mulai project</ButtonLink>
            <ButtonLink to="/products" tone="outline">Jelajahi RandFolio</ButtonLink>
          </div>
        }
        aside={
          <div className="service-hero-map">
            <div className="service-hero-map__intro">
              <span>Cara kita bisa bekerja sama</span>
              <p>Mulai dari level arahan yang benar-benar dibutuhkan website-mu.</p>
            </div>
            {[
              ["01", "Setup template", "Buat RandFolio terasa milikmu"],
              ["02", "Custom website", "Bentuk digital presence yang lebih jelas"],
              ["03", "Strategi website", "Ubah ide yang tersebar menjadi plan yang berguna"],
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
              <span>Cocok untuk</span>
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
          eyebrow="Jelas sebelum berkomitmen"
          invert
          title={
            <>
              Mulai dari rekomendasi
              <br />
              {" "}
              <em>lanjut ke proposal</em>
            </>
          }
          copy="Harga mengikuti scope yang sebenarnya, bukan janji yang samar. Brief-mu membantu menemukan bentuk kerja sama paling tepat dan efisien."
        />
        <ButtonLink to="/brief" tone="paper" reveal>
          Ceritakan project-mu
        </ButtonLink>
      </section>
    </>
  );
}
