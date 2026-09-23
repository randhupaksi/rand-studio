import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { ProductPreview } from "@/components/ui/product-preview";
import { proofPoints } from "@/data/proof";

export function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work dan bukti"
        title={
          <>
            Lihat yang nyata
            <br />
            {" "}
            <em>Bukan sekadar janji</em>
          </>
        }
        intro="RandStudio dimulai dari craft product yang bisa dilihat dan proses yang terbuka. Hasil client hanya akan dipublikasikan dengan konteks dan izin yang akurat."
      />
      <section className="work-primary section-pad paper-section">
        <div className="work-index">01 / PRODUCT SYSTEM</div>
        <div className="work-copy" data-reveal>
          <p>RandFolio</p>
          <h2>Product portfolio untuk ceritamu</h2>
          <p>
            Brand direction, content model, layout responsive, motion,
            navigation, beberapa route presentasi, dan static brief flow
            dikembangkan sebagai satu sistem.
          </p>
          <ButtonLink to="/products" tone="outline" reveal>
            Lihat detail product
          </ButtonLink>
        </div>
        <div data-reveal>
          <ProductPreview compact />
        </div>
      </section>
      <section className="proof-list section-pad">
        {proofPoints.slice(1).map((point, index) => (
          <article key={point.label} data-reveal>
            <span>0{index + 2}</span>
            <div>
              <p>{point.label}</p>
              <h3>{point.value}</h3>
            </div>
            <p>{point.copy}</p>
          </article>
        ))}
      </section>
      <section className="honest-empty section-pad coral-section">
        <span className="eyebrow">Apa berikutnya?</span>
        <h2>Ruang ini untuk project berikutnya</h2>
        <p>
          Project awal, keputusan, dan hasilnya akan didokumentasikan di sini
          saat sudah nyata dan memang tepat untuk dibagikan.
        </p>
        <ButtonLink to="/brief" tone="paper" reveal>
          Bangun project berikutnya
        </ButtonLink>
      </section>
    </>
  );
}
