import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="not-found section-pad">
      <span className="eyebrow">404 / Wrong turn</span>
      <h1>This page is not part of the story</h1>
      <p>The route may have moved, but the studio is still here.</p>
      <Link className="button button-lime" data-cta-reveal to="/">
        Return home <ArrowRight size={18} />
      </Link>
    </section>
  );
}
