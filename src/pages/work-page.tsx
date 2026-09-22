import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { ProductPreview } from "@/components/ui/product-preview";
import { proofPoints } from "@/data/proof";

export function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work and proof"
        title={
          <>
            See what exists
            <br />
            <em>Not what is implied</em>
          </>
        }
        intro="RandStudio is beginning with visible product craft and an open process. Client outcomes will only be published with accurate context and permission."
      />
      <section className="work-primary section-pad paper-section">
        <div className="work-index">01 / PRODUCT SYSTEM</div>
        <div className="work-copy" data-reveal>
          <p>RandFolio</p>
          <h2>A portfolio product built to hold different kinds of ambition</h2>
          <p>
            Brand direction, content model, responsive layouts, motion,
            navigation, multiple presentation routes, and a static brief flow
            developed as one system.
          </p>
          <ButtonLink to="/products" tone="outline" reveal>
            View product details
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
        <span className="eyebrow">What comes next</span>
        <h2>Client work will earn this space</h2>
        <p>
          Founding projects, decisions, and outcomes will be documented here
          when they are real and appropriate to share.
        </p>
        <ButtonLink to="/brief" tone="paper" reveal>
          Build the next one
        </ButtonLink>
      </section>
    </>
  );
}
