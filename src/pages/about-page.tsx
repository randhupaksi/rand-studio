import { ButtonLink } from '@/components/ui/button-link'
import { PageHero } from '@/components/ui/page-hero'
import { SectionIntro } from '@/components/ui/section-intro'
import { studioPrinciples } from '@/data/about'

export function AboutPage() {
  return (
    <>
      <PageHero
        className="about-page-hero"
        eyebrow="Tentang RandStudio"
        title={
          <>
            Satu studio,
            <br /> <em>dari brief ke browser</em>
          </>
        }
        intro="RandStudio adalah studio digital independen untuk membantu mengubah ide menjadi website, desain interface, dan project web dengan arah yang jelas."
        aside={
          <div className="about-studio-profile">
            <div className="about-studio-profile__byline">
              <span>Pendiri &amp; penggerak</span>
              <strong>Randhu</strong>
            </div>
            <p>Strategi, interface, dan frontend tetap terhubung dari brief sampai handoff.</p>
            <ol className="about-studio-route" aria-label="Alur kerja RandStudio">
              <li>
                <span>01</span>Arah
              </li>
              <li>
                <span>02</span>Interface
              </li>
              <li>
                <span>03</span>Frontend
              </li>
            </ol>
          </div>
        }
      />
      <section className="manifesto section-pad paper-section">
        <p className="eyebrow">Premisnya</p>
        <h2 className="manifesto-title" data-reveal>
          Ide baik layak diwujudkan
        </h2>
        <div className="manifesto-copy text-paper-muted" data-reveal>
          <p>
            Setiap project dimulai dari kebutuhan yang berbeda. Ada yang membutuhkan website, ada
            yang perlu alur dan tampilan di Figma, dan ada yang ingin belajar menyelesaikan project
            web dengan lebih paham.
          </p>
          <p>
            RandStudio membantu memilih langkah yang sesuai - mulai dari arahan desain dan
            development sampai bimbingan teknis.
          </p>
        </div>
      </section>
      <section className="principles section-pad">
        <SectionIntro
          index="01"
          eyebrow="Prinsip kerja"
          invert
          title={
            <>
              Nilai kami terlihat
              <br /> <em>di setiap keputusan</em>
            </>
          }
        />
        <div className="mt-20 border-t border-[var(--line)]">
          {studioPrinciples.map(({ title, copy }, index) => (
            <article
              className="grid grid-cols-[70px_.8fr_1fr] gap-8 border-b border-[var(--line)] py-8 max-[760px]:grid-cols-1 max-[760px]:gap-4"
              key={title}
              data-reveal
            >
              <span className="font-mono text-[.7rem] leading-none">0{index + 1}</span>
              <h3 className="m-0 text-[1.8rem]">{title}</h3>
              <p className="m-0 text-muted">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="founder-note section-pad violet-section grid grid-cols-[1.1fr_.7fr] items-end gap-[8vw] max-[760px]:grid-cols-1 max-[760px]:gap-8">
        <div>
          <p className="eyebrow">Catatan dari Randhu</p>
          <h2 className="mt-8 mb-0 text-[clamp(3rem,5.5vw,6rem)] leading-[.98] tracking-[-.05em]">
            Ide jelas, proses lebih terarah
          </h2>
        </div>
        <div>
          <p className="text-[#e4daf5]">
            RandStudio tumbuh dari proses membuat dan menyempurnakan digital product secara
            langsung. Studio ini membantu mewujudkan ide digital melalui website, desain, serta
            pendampingan project web yang disesuaikan dengan brief.
          </p>
          <ButtonLink to="/brief" tone="paper" className="mt-8" reveal>
            Ceritakan project-mu
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
