import { ArrowRight, Check } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button-link'
import { PageHero } from '@/components/ui/page-hero'
import { SectionIntro } from '@/components/ui/section-intro'
import { services } from '@/data/services'

export function ServicesPage() {
  const featuredServices = services.filter(service => service.featured)

  return (
    <>
      <PageHero
        className="services-page-hero"
        eyebrow="Services"
        title={
          <>
            Design, build,
            <br /> <em>and learn</em>
          </>
        }
        intro="Website, desain Figma, materi visual, atau bimbingan project web. Pilih bentuk bantuan yang sesuai dengan kebutuhanmu."
        actions={
          <div className="page-hero-actions__row flex flex-wrap gap-[.8rem] max-[760px]:mx-auto max-[760px]:grid max-[760px]:w-[min(100%,25rem)] max-[760px]:gap-[.55rem] max-[760px]:[&_.button]:min-w-0 max-[760px]:[&_.button]:w-full max-[760px]:[&_.button]:px-[.65rem] max-[760px]:[&_.button]:text-[.78rem] max-[760px]:[&_.button]:whitespace-nowrap">
            <ButtonLink to="/brief">Mulai project</ButtonLink>
            <ButtonLink to="/profile" tone="outline">
              Kenali pemilik studio
            </ButtonLink>
          </div>
        }
        aside={
          <div className="service-hero-map mt-8 grid w-full grid-cols-2 border-t border-b border-white/30 text-left max-[760px]:mt-6 max-[760px]:grid-cols-1">
            <div className="service-hero-map__intro col-[1/-1] grid gap-[.7rem] py-4 pb-[1.35rem]">
              <span className="font-mono text-[.7rem] leading-[1.2] tracking-[.1em] text-lime uppercase">
                Cara kita bisa bekerja sama
              </span>
              <p className="m-0 max-w-96 text-[.9rem] leading-[1.55] text-white/60">
                Pilih layanan inti, lalu sesuaikan detailnya dengan kebutuhan project-mu.
              </p>
            </div>
            {featuredServices.map((service, index) => (
              <a
                href={`#service-${service.number}`}
                className={`service-hero-map__item group grid grid-cols-[2rem_minmax(0,1fr)_1rem] items-start gap-4 border-t border-white/20 px-5 py-[1.15rem] text-inherit no-underline transition-colors duration-250 hover:bg-white/6 focus-visible:bg-white/6 max-[760px]:px-0 ${index % 2 === 1 ? 'border-l border-l-white/20 max-[760px]:border-l-0' : ''}`}
                data-hero-reveal
                key={service.number}
              >
                <span className="font-mono text-[.7rem] leading-[1.2] tracking-[.1em] text-lime uppercase">
                  {service.number}
                </span>
                <div>
                  <strong className="block text-[1.1rem] tracking-[-.035em]">
                    {service.title}
                  </strong>
                  <p className="mt-[.35rem] mb-0 text-[.82rem] leading-[1.55] text-white/60">
                    {service.summary}
                  </p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  size={16}
                  className="text-lime transition-transform duration-250 group-hover:translate-x-1"
                />
              </a>
            ))}
          </div>
        }
      />
      <section className="service-catalog section-pad paper-section pt-8">
        {services.map(service => (
          <article
            id={`service-${service.number}`}
            className={`service-detail accent-${service.accent} scroll-mt-28 grid grid-cols-[1.15fr_.65fr_.6fr] gap-[clamp(2rem,5vw,6rem)] border-b border-[var(--paper-line)] py-16 max-[760px]:scroll-mt-6 max-[760px]:grid-cols-1 max-[760px]:gap-4`}
            key={service.title}
            data-reveal
          >
            <div className="service-title">
              <span className="font-mono text-[.7rem] leading-none uppercase">
                {service.number}
              </span>
              <h2
                className={`my-[1.2rem] text-[clamp(2.8rem,5vw,5rem)] leading-[.9] tracking-[-.065em] ${service.accent === 'lime' ? 'text-[#5b7700]' : service.accent === 'violet' ? 'text-[#6636c9]' : service.accent === 'blue' ? 'text-[#2178a5]' : service.accent === 'coral' ? 'text-[#ca4434]' : 'text-[#bd3d7c]'}`}
              >
                {service.title}
              </h2>
              <p className="text-paper-muted">{service.summary}</p>
              <ButtonLink
                to={`/services/${service.slug}`}
                tone="outline"
                className="service-detail__link mt-7"
              >
                Lihat detail layanan
              </ButtonLink>
            </div>
            <div className="service-fit pt-8 max-[760px]:pt-4">
              <span className="font-mono text-[.7rem] leading-none uppercase">Cocok untuk</span>
              <p className="text-paper-muted">{service.bestFor}</p>
            </div>
            <ul className="mt-8 mb-0 list-none p-0 max-[760px]:mt-4">
              {service.includes.map(item => (
                <li
                  className="flex items-center gap-[.65rem] border-b border-[var(--paper-line)] py-3"
                  key={item}
                >
                  <Check size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <section className="scope-note section-pad violet-section grid grid-cols-[minmax(0,1.2fr)_minmax(300px,.6fr)] items-end gap-[clamp(2.5rem,8vw,8rem)] py-[clamp(4rem,6vw,6rem)] max-[760px]:grid-cols-1 max-[760px]:items-start max-[760px]:gap-8">
        <SectionIntro
          eyebrow="Jelas sebelum berkomitmen"
          invert
          title={
            <>
              Mulai dari <em>brief</em>
            </>
          }
        />
        <div className="grid max-w-[32rem] gap-6" data-reveal>
          <p className="m-0 text-[1.05rem] leading-[1.65] text-[#e1d5f7]">
            Ceritakan kebutuhanmu lewat brief singkat. Kami akan meninjau scope dan kisaran biaya
            sebelum kamu memutuskan - mengisi brief belum berarti berkomitmen.
          </p>
          <ButtonLink to="/brief" tone="paper" className="w-fit">
            Ceritakan project-mu
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
