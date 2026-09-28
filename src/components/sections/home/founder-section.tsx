import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function FounderSection() {
  return (
    <section className="founder-section section-pad bg-plum">
      <p className="eyebrow text-lime" data-reveal>
        Dipimpin langsung oleh founder
      </p>
      <div className="founder-grid mt-8 grid grid-cols-[1.35fr_.65fr] items-end gap-[8vw] max-[760px]:grid-cols-1 max-[760px]:gap-8">
        <h2 className="m-0 max-w-[900px] text-[clamp(3rem,6vw,6.4rem)] leading-[.97] tracking-[-.05em]" data-reveal>
          Satu arah, dari ide sampai rilis
        </h2>
        <div data-reveal>
          <p className="text-muted">
            RandStudio dibangun oleh Randhu sebagai studio independen yang
            frontend-led. Strategy, keputusan interface, dan implementation
            tetap berdekatan supaya website-mu tidak kehilangan tujuan di tengah
            proses handoff.
          </p>
          <Link className="text-link on-dark" data-cta-reveal to="/about">
            Kenali studionya <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
