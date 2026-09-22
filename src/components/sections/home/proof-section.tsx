import { ButtonLink } from "@/components/ui/button-link";
import { SectionIntro } from "@/components/ui/section-intro";
import { proofPoints } from "@/data/proof";

export function ProofSection() {
  return (
    <section className="proof-section section-pad paper-section">
      <SectionIntro
        index="05"
        eyebrow="Proof without theatre"
        title={
          <>
            Inspect the work
            <br />
            <em>Understand the thinking</em>
          </>
        }
        copy="No invented clients or inflated results. Start with what can actually be seen, explored, and discussed."
      />
      <div className="proof-grid">
        {proofPoints.map((point) => (
          <article key={point.label} data-reveal>
            <span>{point.label}</span>
            <h3>{point.value}</h3>
            <p>{point.copy}</p>
          </article>
        ))}
      </div>
      <ButtonLink to="/work" tone="outline" reveal>
        See the proof
      </ButtonLink>
    </section>
  );
}
