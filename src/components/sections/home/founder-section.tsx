import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function FounderSection() {
  return (
    <section className="founder-section section-pad">
      <p className="eyebrow" data-reveal>
        Dipimpin langsung oleh founder
      </p>
      <div className="founder-grid">
        <h2 data-reveal>
          Satu cara berpikir dari pertanyaan pertama sampai detail terakhir
        </h2>
        <div data-reveal>
          <p>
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
