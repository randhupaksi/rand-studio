import { ButtonLink } from "@/components/ui/button-link";
import { ProductPreview } from "@/components/ui/product-preview";
import { SectionIntro } from "@/components/ui/section-intro";

export function ProductFeatureSection() {
  return (
    <section className="product-feature section-pad paper-section grid grid-cols-[minmax(340px,.8fr)_minmax(430px,1fr)] items-center gap-[clamp(3rem,7vw,8rem)] max-[1080px]:grid-cols-1 max-[1080px]:[&_.product-preview]:mt-8">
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
        <div className="feature-points mt-12 mb-12 border-t border-[var(--paper-line)]" data-reveal>
          <p className="m-0 flex gap-[1.2rem] border-b border-[var(--paper-line)] py-4">
            <span className="font-mono text-[.7rem] leading-[1.8]">01</span> Struktur content yang terarah
          </p>
          <p className="m-0 flex gap-[1.2rem] border-b border-[var(--paper-line)] py-4">
            <span className="font-mono text-[.7rem] leading-[1.8]">02</span> Editorial design yang responsive
          </p>
          <p className="m-0 flex gap-[1.2rem] border-b border-[var(--paper-line)] py-4">
            <span className="font-mono text-[.7rem] leading-[1.8]">03</span> Personalisasi dan jalur launch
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
