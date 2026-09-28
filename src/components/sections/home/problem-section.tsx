import { SectionIntro } from "@/components/ui/section-intro";

const problems = [
  [
    "Halaman yang masih kosong",
    "Kamu tahu karyamu, tetapi belum tahu cara mengubahnya menjadi cerita website yang fokus.",
  ],
  [
    "Terlalu banyak yang ingin dijelaskan",
    "Semuanya terasa penting, sehingga pengunjung harus mencari intinya sendiri.",
  ],
  [
    "Website yang tidak kunjung launch",
    "Design, copy, teknologi, dan launch berubah menjadi empat masalah yang terpisah.",
  ],
];

export function ProblemSection() {
  return (
    <section className="problem-section section-pad paper-section" id="why">
      <SectionIntro
        index="01"
        eyebrow="Masalah sebenarnya"
        title={
          <>
            Karyamu sudah jelas
            <br />
            {" "}
            <em>Tampilkan lebih tepat</em>
          </>
        }
        copy="Link yang tersebar, case study yang belum selesai, dan profile yang generik membuat karya bagus lebih sulit dipahami dari yang seharusnya."
      />
      <div className="problem-list mt-[clamp(4rem,8vw,8rem)] border-t border-[var(--paper-line)] max-[760px]:mt-12">
        {problems.map(([title, copy], index) => (
          <article className="grid grid-cols-[80px_minmax(220px,.6fr)_1fr] items-start gap-6 border-b border-[var(--paper-line)] py-8 max-[760px]:grid-cols-[45px_1fr]" key={title} data-reveal>
            <span className="font-mono text-[.72rem] leading-none">0{index + 1}</span>
            <h3 className="m-0 text-[clamp(1.35rem,2vw,2rem)] tracking-[-.04em]">{title}</h3>
            <p className="m-0 max-w-[620px] text-paper-muted max-[760px]:col-start-2">{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
