import { ButtonLink } from '@/components/ui/button-link'
import { SectionIntro } from '@/components/ui/section-intro'
import { WebsitePreview } from '@/components/ui/website-preview'

const approachPoints = [
  'Struktur cerita yang mudah diikuti',
  'Desain editorial yang responsif',
  'Personalisasi dan handoff yang jelas',
]

export function WebsiteApproachSection() {
  return (
    <section className="website-approach section-pad paper-section grid grid-cols-[minmax(340px,.8fr)_minmax(430px,1fr)] items-center gap-[clamp(3rem,7vw,8rem)] max-[1080px]:grid-cols-1 max-[1080px]:[&_.website-preview]:mt-8">
      <div>
        <SectionIntro
          index="03"
          eyebrow="Cara kami bekerja"
          title={
            <>
              Website
              <br /> <em>terarah</em>
            </>
          }
          copy="Strategi konten, desain editorial, dan implementasi responsif disatukan agar karyamu mudah dipahami - bukan sekadar tampil online."
        />
        <div className="mt-12 mb-12 border-t border-[var(--paper-line)]" data-reveal>
          {approachPoints.map((point, index) => (
            <p
              className="m-0 flex gap-[1.2rem] border-b border-[var(--paper-line)] py-4"
              key={point}
            >
              <span className="font-mono text-[.7rem] leading-[1.8]">0{index + 1}</span>
              {point}
            </p>
          ))}
        </div>
        <ButtonLink to="/services" tone="outline" reveal>
          Lihat layanan
        </ButtonLink>
      </div>
      <div data-reveal>
        <WebsitePreview />
      </div>
    </section>
  )
}
