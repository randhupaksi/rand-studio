import { ArrowDownRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { ProductPreview } from "@/components/ui/product-preview";

export function HomeHero() {
  return (
    <section className="home-hero section-pad">
      <div className="hero-copy">
        <p className="eyebrow" data-hero-reveal>
          Independent digital product studio
        </p>
        <h1 data-hero-reveal>
          <span>Your work</span> <em>Made clear</em>
        </h1>
        <p className="hero-intro" data-hero-reveal>
          RandStudio shapes your story, services, and selected work into a
          personal website that feels considered, communicates clearly, and is
          ready to use.
        </p>
        <div className="hero-actions" data-hero-reveal>
          <ButtonLink to="/brief">Start a project</ButtonLink>
          <ButtonLink to="/products" tone="outline">
            Explore RandFolio
          </ButtonLink>
        </div>
      </div>
      <div className="hero-stage" data-hero-reveal>
        <div className="stage-label">
          <span>01</span>
          <span>Flagship product</span>
        </div>
        <ProductPreview compact />
        <div className="hero-orbit orbit-a">Clear direction</div>
        <div className="hero-orbit orbit-b">Built to adapt</div>
      </div>
      <a className="scroll-cue" data-hero-reveal href="#why">
        <span>Why it matters</span>
        <ArrowDownRight size={18} />
      </a>
    </section>
  );
}
