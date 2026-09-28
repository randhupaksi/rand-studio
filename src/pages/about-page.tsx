import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { studioPrinciples } from "@/data/about";

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Tentang RandStudio"
        title={
          <>
            Kecil dalam tim
            <br />
            {" "}
            <em>Serius pada hasil</em>
          </>
        }
        intro="RandStudio adalah studio web independen yang dibuat Randhu untuk menghubungkan product thinking, editorial interface design, dan frontend craft."
        aside="Fokus pada website personal, portfolio, dan digital presence yang jelas untuk kamu yang punya karya layak dipahami."
      />
      <section className="manifesto section-pad paper-section">
        <p className="eyebrow">Premisnya</p>
        <h2 className="my-12 max-w-[1200px] text-[clamp(3.1rem,6vw,6.5rem)] leading-[.98] tracking-[-.05em] max-[760px]:text-5xl" data-reveal>
          Karyamu lebih mudah dipahami, lebih mudah dipilih
        </h2>
        <div className="manifesto-copy ml-auto grid max-w-[700px] grid-cols-2 gap-8 text-paper-muted max-[760px]:grid-cols-1" data-reveal>
          <p>
            Itu membutuhkan lebih dari sekadar menambah section ke template.
            Materialnya butuh hierarchy. Interface-nya butuh karakter. Hasil
            akhirnya harus nyaman dipakai di phone nyata, kuat menghadapi content
            sungguhan, dan memberi orang langkah berikutnya yang jelas.
          </p>
          <p>
            RandStudio sengaja tetap fokus supaya semua hal itu bisa ditangani
            sebagai satu masalah yang terhubung.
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
              <br />
              {" "}
              <em>di setiap keputusan</em>
            </>
          }
        />
        <div className="mt-20 border-t border-[var(--line)]">
          {studioPrinciples.map(({ title, copy }, index) => (
            <article className="grid grid-cols-[70px_.8fr_1fr] gap-8 border-b border-[var(--line)] py-8 max-[760px]:grid-cols-1 max-[760px]:gap-4" key={title} data-reveal>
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
            Karya serius, tampil meyakinkan
          </h2>
        </div>
        <div>
          <p className="text-[#e4daf5]">
            RandStudio tumbuh dari proses membuat dan menyempurnakan digital
            product secara langsung. Studio ini menjadi tempat untuk mengubah
            craft tersebut menjadi layanan yang fokus: membantu kamu bergerak
            dari material yang tersebar menuju website yang bisa kamu kirimkan
            dengan percaya diri.
          </p>
          <ButtonLink to="/brief" tone="paper" className="mt-8" reveal>
            Ceritakan project-mu
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
