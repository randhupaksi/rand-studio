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
      <div className="problem-list">
        {problems.map(([title, copy], index) => (
          <article key={title} data-reveal>
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
