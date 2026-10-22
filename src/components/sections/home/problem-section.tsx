import { SectionIntro } from '@/components/ui/section-intro'

const problems = [
  [
    'Ide project belum punya bentuk',
    'Kamu punya kebutuhan atau brief, tetapi masih bingung mulai dari desain, struktur, atau kode.',
  ],
  [
    'Tampilan belum terasa satu arah',
    'Website, prototype, dan materi visual perlu menyampaikan pesan dengan lebih konsisten.',
  ],
  [
    'Belajar web terasa mentok',
    'Debugging dan konsep yang belum jelas bisa membuat tugas atau project sulit dilanjutkan.',
  ],
]

export function ProblemSection() {
  return (
    <section className="problem-section section-pad paper-section" id="why">
      <SectionIntro
        index="01"
        eyebrow="Masalah sebenarnya"
        title={
          <>
            Ide dan project-mu
            <br /> <em>butuh arah yang tepat</em>
          </>
        }
        copy="Setiap kebutuhan berbeda: ada yang perlu dibangun, dirancang, atau dipahami langkah demi langkah. Mulai dari tantangan yang sedang kamu hadapi."
      />
      <div className="problem-list mt-[clamp(4rem,8vw,8rem)] border-t border-[var(--paper-line)] max-[760px]:mt-12">
        {problems.map(([title, copy], index) => (
          <article
            className="grid grid-cols-[80px_minmax(220px,.6fr)_1fr] items-start gap-6 border-b border-[var(--paper-line)] py-8 max-[760px]:grid-cols-[45px_1fr]"
            key={title}
            data-reveal
          >
            <span className="font-mono text-[.72rem] leading-none">0{index + 1}</span>
            <h3 className="m-0 text-[clamp(1.35rem,2vw,2rem)] tracking-[-.04em]">{title}</h3>
            <p className="m-0 max-w-[620px] text-paper-muted max-[760px]:col-start-2">{copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
