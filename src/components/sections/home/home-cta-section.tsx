import { ButtonLink } from "@/components/ui/button-link";

export function HomeCtaSection() {
  return (
    <section className="closing-cta section-pad coral-section">
      <p className="eyebrow" data-reveal>
        Have work worth placing properly?
      </p>
      <h2 data-reveal>
        Bring the raw material
        <br />
        <em>We will find the shape</em>
      </h2>
      <div>
        <ButtonLink to="/brief" tone="paper" reveal>
          Start your brief
        </ButtonLink>
        <p data-reveal>No polished brief required. Honest context is enough.</p>
      </div>
    </section>
  );
}
