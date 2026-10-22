import { ButtonLink } from '@/components/ui/button-link'

export function HomeCtaSection() {
  return (
    <section className="closing-cta section-pad coral-section grid grid-cols-[1fr_auto] items-end gap-x-16 gap-y-6 max-[760px]:grid-cols-1">
      <p className="eyebrow col-[1/-1] max-[760px]:col-auto" data-reveal>
        Punya ide atau project digital yang ingin diwujudkan?
      </p>
      <h2
        className="m-0 text-[clamp(3.3rem,7vw,7.7rem)] leading-[.95] tracking-[-.05em]"
        data-reveal
      >
        Wujudkan ide
        <br />
        <em>dengan arah jelas</em>
      </h2>
      <div className="max-[760px]:mt-4">
        <ButtonLink to="/brief" tone="paper" reveal>
          Mulai brief-mu
        </ButtonLink>
        <p className="mt-4 mb-0 max-w-[280px] text-[.83rem]" data-reveal>
          Brief lengkap belum wajib. Ceritakan apa yang ingin dibuat atau dipelajari.
        </p>
      </div>
    </section>
  )
}
