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
        intro="Setup template, custom website, atau strategi—pilih bantuan yang tepat untuk kebutuhanmu."
        actions={
          <div className="page-hero-actions__row flex flex-wrap gap-[.8rem] max-[760px]:mx-auto max-[760px]:grid max-[760px]:w-[min(100%,25rem)] max-[760px]:grid-cols-2 max-[760px]:gap-[.55rem] max-[760px]:[&_.button]:min-w-0 max-[760px]:[&_.button]:w-full max-[760px]:[&_.button]:px-[.65rem] max-[760px]:[&_.button]:text-[.78rem] max-[760px]:[&_.button]:whitespace-nowrap">
            <ButtonLink to="/brief">Mulai project</ButtonLink>
            <ButtonLink to="/products" tone="outline">Jelajahi RandFolio</ButtonLink>
          </div>
        }
        aside={
          <div className="service-hero-map mt-8 grid w-full grid-cols-3 border-t border-b border-white/30 text-left max-[760px]:mt-6 max-[760px]:grid-cols-1">
            <div className="service-hero-map__intro col-[1/-1] grid gap-[.7rem] py-4 pb-[1.35rem]">
              <span className="font-mono text-[.7rem] leading-[1.2] tracking-[.1em] text-lime uppercase">Cara kita bisa bekerja sama</span>
              <p className="m-0 max-w-96 text-[.9rem] leading-[1.55] text-white/60">Mulai dari level arahan yang benar-benar dibutuhkan website-mu.</p>
            </div>
            {[
              ["01", "Setup template", "Buat RandFolio terasa milikmu"],
              ["02", "Custom website", "Bentuk digital presence yang lebih jelas"],
              ["03", "Strategi website", "Ubah ide yang tersebar menjadi plan yang berguna"],
            ].map(([number, title, description], index) => (
              <a href={`#service-${number}`} className={`service-hero-map__item group grid grid-cols-[2rem_minmax(0,1fr)_1rem] items-start gap-4 border-t border-white/20 px-5 py-[1.15rem] text-inherit no-underline transition-colors duration-250 hover:bg-white/6 focus-visible:bg-white/6 max-[760px]:px-0 ${index > 0 ? "border-l border-l-white/20 max-[760px]:border-l-0" : ""}`} data-hero-reveal key={number}>
                <span className="font-mono text-[.7rem] leading-[1.2] tracking-[.1em] text-lime uppercase">{number}</span>
                <div>
                  <strong className="block text-[1.1rem] tracking-[-.035em]">{title}</strong>
                  <p className="mt-[.35rem] mb-0 text-[.82rem] leading-[1.55] text-white/60">{description}</p>
                </div>
                <ArrowRight aria-hidden="true" size={16} className="text-lime transition-transform duration-250 group-hover:translate-x-1" />
              </a>
            ))}
          </div>
        }
      />
      <section className="service-catalog section-pad paper-section pt-8">
        {services.map((service) => (
          <article
            id={`service-${service.number}`}
            className={`service-detail accent-${service.accent} scroll-mt-28 grid grid-cols-[1.15fr_.65fr_.6fr] gap-[clamp(2rem,5vw,6rem)] border-b border-[var(--paper-line)] py-16 max-[760px]:scroll-mt-6 max-[760px]:grid-cols-1 max-[760px]:gap-4`}
            key={service.title}
            data-reveal
          >
            <div className="service-title">
              <span className="font-mono text-[.7rem] leading-none uppercase">{service.number}</span>
              <h2 className={`my-[1.2rem] text-[clamp(2.8rem,5vw,5rem)] leading-[.9] tracking-[-.065em] ${service.accent === "lime" ? "text-[#5b7700]" : service.accent === "violet" ? "text-[#6636c9]" : service.accent === "blue" ? "text-[#2178a5]" : service.accent === "coral" ? "text-[#ca4434]" : "text-[#bd3d7c]"}`}>{service.title}</h2>
              <p className="text-paper-muted">{service.summary}</p>
            </div>
            <div className="service-fit pt-8 max-[760px]:pt-4">
              <span className="font-mono text-[.7rem] leading-none uppercase">Cocok untuk</span>
              <p className="text-paper-muted">{service.bestFor}</p>
            </div>
            <ul className="mt-8 mb-0 list-none p-0 max-[760px]:mt-4">
              {service.includes.map((item) => (
                <li className="flex items-center gap-[.65rem] border-b border-[var(--paper-line)] py-3" key={item}>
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
