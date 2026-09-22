import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function FounderSection() {
  return (
    <section className="founder-section section-pad">
      <p className="eyebrow" data-reveal>
        Founder-led by design
      </p>
      <div className="founder-grid">
        <h2 data-reveal>
          One line of thinking from the first question to the final detail
        </h2>
        <div data-reveal>
          <p>
            RandStudio is built by Randhu as an independent, frontend-led
            studio. Strategy, interface decisions, and implementation stay close
            together - so the website does not lose its purpose between
            handoffs.
          </p>
          <Link className="text-link on-dark" data-cta-reveal to="/about">
            About the studio <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
