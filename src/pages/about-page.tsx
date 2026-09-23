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
        <h2 data-reveal>
          Website yang baik membuat karyamu lebih mudah dipahami dan dipilih
        </h2>
        <div className="manifesto-copy" data-reveal>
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
        <div>
          {studioPrinciples.map(({ title, copy }, index) => (
            <article key={title} data-reveal>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="founder-note section-pad violet-section">
        <div>
          <p className="eyebrow">Catatan dari Randhu</p>
          <h2>
            Karya yang dikerjakan serius layak ditampilkan dengan serius
          </h2>
        </div>
        <div>
          <p>
            RandStudio tumbuh dari proses membuat dan menyempurnakan digital
            product secara langsung. Studio ini menjadi tempat untuk mengubah
            craft tersebut menjadi layanan yang fokus: membantu kamu bergerak
            dari material yang tersebar menuju website yang bisa kamu kirimkan
            dengan percaya diri.
          </p>
          <ButtonLink to="/brief" tone="paper" reveal>
            Ceritakan project yang sedang kamu bangun
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
