import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/button-link'
import { SectionIntro } from '@/components/ui/section-intro'
import { services } from '@/data/services'

export function ServicesSection() {
  const featuredServices = services.filter(service => service.featured)

  return (
    <section className="services-home section-pad bg-ink">
      <SectionIntro
        index="02"
        eyebrow="Cara kita bisa bekerja sama"
        invert
        title={
          <>
            Mulai dari sini
            <br /> <em>Bangun yang tepat</em>
          </>
        }
        copy="Dari website sampai desain dan bimbingan web, pilih dukungan yang cocok untuk ide atau project-mu."
      />
      <div className="service-rows mt-20 mb-12 border-t border-[var(--line)]">
        {featuredServices.map(service => (
          <Link
            to={`/services/${service.slug}`}
            className={`service-row accent-${service.accent} grid grid-cols-[70px_.7fr_1fr_auto] items-center gap-6 border-b border-[var(--line)] py-[2.2rem] text-studio-white no-underline transition-[padding,color] duration-300 hover:px-[1.2rem] max-[760px]:grid-cols-[45px_1fr_auto] ${service.accent === 'lime' ? 'hover:text-lime' : service.accent === 'violet' ? 'hover:text-violet-bright' : 'hover:text-blue'}`}
            key={service.title}
            data-reveal
          >
            <span className="font-mono text-[.72rem] leading-none">{service.number}</span>
            <h3 className="m-0 text-[clamp(1.7rem,3vw,3rem)] tracking-[-.055em] max-[760px]:text-[1.8rem]">
              {service.title}
            </h3>
            <p className="m-0 text-muted max-[760px]:col-[2/-1]">{service.summary}</p>
            <ArrowRight
              aria-hidden="true"
              size={22}
              className="max-[760px]:col-start-3 max-[760px]:row-start-1"
            />
          </Link>
        ))}
      </div>
      <ButtonLink to="/services" tone="paper" reveal>
        Lihat semua layanan
      </ButtonLink>
    </section>
  )
}
