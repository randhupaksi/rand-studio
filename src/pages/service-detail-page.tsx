import { ArrowLeft, Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/button-link'
import { NotFoundPage } from '@/pages/not-found-page'
import { services } from '@/data/services'

const accentClass = {
  lime: 'service-detail-page--lime',
  violet: 'service-detail-page--violet',
  blue: 'service-detail-page--blue',
  coral: 'service-detail-page--coral',
  pink: 'service-detail-page--pink',
} as const

export function ServiceDetailPage() {
  const { serviceSlug } = useParams()
  const service = services.find(item => item.slug === serviceSlug)

  if (!service) return <NotFoundPage />

  return (
    <div className={`service-detail-page ${accentClass[service.accent]}`}>
      <section className="service-detail-hero section-pad">
        <Link className="service-detail-hero__back" to="/services">
          <ArrowLeft aria-hidden="true" size={16} />
          Kembali ke semua layanan
        </Link>
        <div className="service-detail-hero__main">
          <p className="eyebrow">Layanan {service.number}</p>
          <h1>{service.title}</h1>
          <p className="service-detail-hero__lede">{service.detailIntro}</p>
        </div>
        <aside className="service-detail-hero__fit">
          <span className="eyebrow">Cocok untuk</span>
          <p>{service.bestFor}</p>
          <ButtonLink to="/brief" className="service-detail-hero__cta">
            Bahas kebutuhanmu
          </ButtonLink>
        </aside>
      </section>

      <section className="service-detail-body section-pad paper-section">
        <aside className="service-detail-index">
          <p className="eyebrow">Detail layanan {service.number}</p>
          <strong>{service.title}</strong>
          <nav aria-label="Daftar isi detail layanan">
            <a href="#service-scope">Ruang lingkup</a>
            <a href="#service-process">Tahapan kerja</a>
            <a href="#service-preparation">Persiapan &amp; ketentuan</a>
          </nav>
        </aside>

        <div className="service-detail-content">
          <section
            className="service-detail-block"
            id="service-scope"
            aria-labelledby="service-scope-title"
          >
            <header className="service-detail-block__heading">
              <p className="eyebrow">01 / Ruang lingkup</p>
              <h2 id="service-scope-title">Yang dikerjakan</h2>
              <p>{service.summary}</p>
            </header>
            <ul className="service-detail-includes" aria-label={`Cakupan ${service.title}`}>
              {service.includes.map((item, index) => (
                <li key={item}>
                  <span>0{index + 1}</span>
                  <Check aria-hidden="true" size={17} />
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </section>

          <section
            className="service-detail-block"
            id="service-process"
            aria-labelledby="service-process-title"
          >
            <header className="service-detail-block__heading">
              <p className="eyebrow">02 / Proses</p>
              <h2 id="service-process-title">Tahapan kerja</h2>
            </header>
            <ol className="service-detail-process__steps">
              {service.process.map((step, index) => (
                <li key={step.title}>
                  <span>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </li>
              ))}
            </ol>
          </section>

          <section
            className="service-detail-block"
            id="service-preparation"
            aria-labelledby="service-preparation-title"
          >
            <header className="service-detail-block__heading">
              <p className="eyebrow">03 / Persiapan &amp; ketentuan</p>
              <h2 id="service-preparation-title">Sebelum mulai</h2>
            </header>
            <div className="service-detail-preparation__content">
              <ul>
                {service.preparation.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <aside>
                <span>Batas layanan</span>
                <p>{service.scopeNote}</p>
              </aside>
            </div>
          </section>

          <div className="service-detail-next-step">
            <div>
              <span className="eyebrow">Langkah berikutnya</span>
              <p>
                Ceritakan konteksmu agar cakupan dan kebutuhan project bisa dibahas dengan jelas.
              </p>
            </div>
            <ButtonLink to="/brief">Isi brief singkat</ButtonLink>
          </div>
        </div>
      </section>
    </div>
  )
}
