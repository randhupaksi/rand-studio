import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { ProductPreview } from "@/components/ui/product-preview";
import { proofPoints } from "@/data/proof";

export function WorkPage() {
  return (
    <>
      <PageHero
        className="work-page-hero"
        eyebrow="Work dan bukti"
        title={
          <>
            Lihat karyanya
            <br />
            {" "}
            <em>Kenali prosesnya</em>
          </>
        }
        intro="Lihat satu product yang dibangun langsung di RandStudio, lalu kenali keputusan dan proses di baliknya. Karya client akan ditampilkan saat konteks dan izinnya jelas."
        aside={
          <div className="work-proof-card">
            <span className="font-mono text-[.68rem] leading-none tracking-[.12em] text-[var(--lime)] uppercase">
              Bukti product · 01
            </span>
            <strong>RandFolio</strong>
            <p>Fondasi portfolio personal yang memperlihatkan arah, interface, dan implementasi dalam satu sistem.</p>
            <ButtonLink to="/products" tone="outline" className="mt-5">
              Lihat RandFolio
            </ButtonLink>
          </div>
        }
      />
      <section id="work-primary" className="work-primary section-pad paper-section grid grid-cols-[.3fr_.8fr_1fr] items-center gap-[5vw] max-[1080px]:grid-cols-[.2fr_1fr] max-[1080px]:[&>div:last-child]:col-start-2 max-[760px]:grid-cols-1 max-[760px]:[&>div:last-child]:col-auto">
        <div className="work-index font-mono text-[.72rem] font-semibold leading-[1.2] tracking-[.14em] uppercase">01 / PRODUCT SYSTEM</div>
        <div className="work-copy" data-reveal>
          <p className="font-mono text-[.7rem] leading-none text-[#6a6268] uppercase">RandFolio</p>
          <h2 className="my-[1.2rem] text-[clamp(2.5rem,4.2vw,4.8rem)] leading-[.94] tracking-[-.06em]">Product portfolio untuk ceritamu</h2>
          <p className="text-paper-muted">
            Brand direction, content model, layout responsive, motion,
            navigation, beberapa route presentasi, dan static brief flow
            dikembangkan sebagai satu sistem.
          </p>
          <ButtonLink to="/products" tone="outline" className="mt-[1.6rem]" reveal>
            Lihat detail product
          </ButtonLink>
        </div>
        <div data-reveal>
          <ProductPreview compact />
        </div>
      </section>
      <section className="proof-list section-pad">
        {proofPoints.slice(1).map((point, index) => (
          <article className="grid grid-cols-[.2fr_.7fr_1fr] items-start gap-12 border-b border-[var(--line)] py-10 max-[760px]:grid-cols-1 max-[760px]:gap-4" key={point.label} data-reveal>
            <span className="font-mono text-[.7rem] leading-none">0{index + 2}</span>
            <div>
              <p className="font-mono text-[.7rem] leading-none uppercase">{point.label}</p>
              <h3 className="mt-2 mb-0 text-[2rem]">{point.value}</h3>
            </div>
            <p className="m-0 text-muted">{point.copy}</p>
          </article>
        ))}
      </section>
      <section className="honest-empty section-pad coral-section grid grid-cols-[.3fr_1fr_.7fr_auto] items-center gap-12 max-[1080px]:grid-cols-[.3fr_1fr] max-[1080px]:[&>p]:col-start-2 max-[1080px]:[&>.button]:col-start-2 max-[760px]:grid-cols-1 max-[760px]:[&>p]:col-auto max-[760px]:[&>.button]:col-auto">
        <span className="eyebrow">Apa berikutnya?</span>
        <h2 className="m-0 text-[clamp(2.6rem,4.8vw,5.3rem)] leading-[.93] tracking-[-.06em]">Giliran karyamu</h2>
        <p className="m-0">
          Project awal, keputusan, dan hasilnya akan didokumentasikan di sini
          saat sudah nyata dan memang tepat untuk dibagikan.
        </p>
        <ButtonLink to="/brief" tone="paper" reveal>
          Mulai project-mu
        </ButtonLink>
      </section>
    </>
  );
}
