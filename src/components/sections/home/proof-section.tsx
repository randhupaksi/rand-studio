import { ButtonLink } from '@/components/ui/button-link'
import { SectionIntro } from '@/components/ui/section-intro'
import { proofPoints } from '@/data/proof'

export function ProofSection() {
  return (
    <section className="proof-section section-pad paper-section">
      <SectionIntro
        index="05"
        eyebrow="Bukti tanpa drama"
        title={
          <>
            Lihat yang nyata
            <br /> <em>Pahami cara kerjanya</em>
          </>
        }
        copy="Kami tidak mengada-adakan hasil. Yang bisa kamu nilai adalah cara kerja, ruang lingkup, dan siapa yang menangani project-mu."
      />
      <div className="proof-grid mt-20 mb-12 grid grid-cols-2 gap-4 max-[760px]:grid-cols-1">
        {proofPoints.map(point => (
          <article
            className="flex min-h-[260px] flex-col rounded-[1.2rem] border border-[var(--paper-line)] p-[1.8rem] max-[760px]:min-h-[230px]"
            key={point.label}
            data-reveal
          >
            <span className="font-mono text-[.7rem] leading-[1.2] uppercase">{point.label}</span>
            <h3 className="mt-12 mb-4 text-[clamp(1.8rem,3vw,3rem)] tracking-[-.055em]">
              {point.value}
            </h3>
            <p className="m-0 text-paper-muted">{point.copy}</p>
          </article>
        ))}
      </div>
      <ButtonLink to="/profile" tone="outline" reveal>
        Kenali pemilik studio
      </ButtonLink>
    </section>
  )
}
