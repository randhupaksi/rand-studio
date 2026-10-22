import { SectionIntro } from '@/components/ui/section-intro'
import { process } from '@/data/process'

export function ProcessSection() {
  return (
    <section className="process-section section-pad violet-section bg-[#2a173b]">
      <SectionIntro
        index="04"
        eyebrow="Proses yang terarah"
        invert
        title={
          <>
            Lebih sedikit ragu
            <br /> <em>Lebih cepat melangkah</em>
          </>
        }
        copy="Prosesnya membuat setiap keputusan terlihat dan setiap tahap punya alasan yang jelas."
      />
      <div className="process-grid mt-20 grid grid-cols-4 border border-white/30 max-[1080px]:grid-cols-2 max-[760px]:grid-cols-1">
        {process.map(step => (
          <article
            className="flex min-h-[230px] flex-col border-r border-white/30 p-[1.7rem] last:border-r-0 max-[1080px]:nth-[2]:border-r-0 max-[1080px]:nth-[-n+2]:border-b max-[1080px]:nth-[-n+2]:border-white/30 max-[760px]:min-h-[210px] max-[760px]:border-r-0 max-[760px]:border-b max-[760px]:border-white/30 max-[760px]:last:border-b-0"
            key={step.number}
            data-reveal
          >
            <span className="font-mono text-[.85rem] leading-none">{step.number}</span>
            <h3 className="mt-auto mb-[.8rem] text-2xl tracking-[-.04em]">{step.title}</h3>
            <p className="m-0 text-[#e3d9f4]">{step.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
