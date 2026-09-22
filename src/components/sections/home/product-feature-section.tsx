import { ButtonLink } from "@/components/ui/button-link";
import { ProductPreview } from "@/components/ui/product-preview";
import { SectionIntro } from "@/components/ui/section-intro";

export function ProductFeatureSection() {
  return (
    <section className="product-feature section-pad paper-section">
      <div className="product-copy">
        <SectionIntro
          index="03"
          eyebrow="Flagship product"
          title={
            <>
              RandFolio,
              <br />
              <em>A proven place to begin</em>
            </>
          }
          copy="One flexible portfolio system, shaped around real people instead of generic placeholder content."
        />
        <div className="feature-points" data-reveal>
          <p>
            <span>01</span> Guided content structure
          </p>
          <p>
            <span>02</span> Responsive editorial design
          </p>
          <p>
            <span>03</span> Personalization and launch path
          </p>
        </div>
        <ButtonLink to="/products" tone="outline" reveal>
          Explore the product
        </ButtonLink>
      </div>
      <div data-reveal>
        <ProductPreview />
      </div>
    </section>
  );
}
