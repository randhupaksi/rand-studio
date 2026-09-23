import { ArrowDownRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { ProductPreview } from "@/components/ui/product-preview";

export function HomeHero() {
  return (
    <section className="home-hero section-pad">
      <div className="hero-copy">
        <p className="eyebrow" data-hero-reveal>
          Studio digital independen
        </p>
        <h1 data-hero-reveal>
          <span>Your work</span> <em>Made clear</em>
        </h1>
        <p className="hero-intro" data-hero-reveal>
          RandStudio membantu menyusun cerita, layanan, dan karya pilihanmu
          menjadi website personal yang terasa matang, mudah dipahami, dan siap
          dipakai.
        </p>
        <div className="hero-actions" data-hero-reveal>
          <ButtonLink to="/brief">Mulai project</ButtonLink>
          <ButtonLink to="/products" tone="outline">
            Jelajahi RandFolio
          </ButtonLink>
        </div>
      </div>
      <div className="hero-stage" data-hero-reveal>
        <div className="stage-label">
          <span>01</span>
          <span>Produk utama</span>
        </div>
        <ProductPreview compact />
        <div className="hero-orbit orbit-a">Arah yang jelas</div>
        <div className="hero-orbit orbit-b">Siap menyesuaikan</div>
      </div>
      <a className="scroll-cue" data-hero-reveal href="#why">
        <span>Kenapa ini penting</span>
        <ArrowDownRight size={18} />
      </a>
    </section>
  );
}
