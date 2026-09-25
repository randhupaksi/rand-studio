import { ButtonLink } from "@/components/ui/button-link";
import { ProductPreview } from "@/components/ui/product-preview";
import { SectionIntro } from "@/components/ui/section-intro";

export function ProductFeatureSection() {
  return (
    <section className="product-feature section-pad paper-section">
      <div className="product-copy">
        <SectionIntro
          index="03"
          eyebrow="Produk utama"
          title={
            <>
              RandFolio
              <br />
              {" "}
              <em>Awal yang siap dipakai</em>
            </>
          }
        copy="Satu sistem portfolio yang fleksibel, dibentuk untuk orang nyata, bukan content placeholder yang generik."
        />
        <div className="feature-points" data-reveal>
          <p>
            <span>01</span> Struktur content yang terarah
          </p>
          <p>
            <span>02</span> Editorial design yang responsive
          </p>
          <p>
            <span>03</span> Personalisasi dan jalur launch
          </p>
        </div>
        <ButtonLink to="/products" tone="outline" reveal>
          Jelajahi produknya
        </ButtonLink>
      </div>
      <div data-reveal>
        <ProductPreview />
      </div>
    </section>
  );
}
