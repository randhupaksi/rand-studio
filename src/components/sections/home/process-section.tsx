import { SectionIntro } from "@/components/ui/section-intro";
import { process } from "@/data/process";

export function ProcessSection() {
  return (
    <section className="process-section section-pad violet-section">
      <SectionIntro
        index="04"
        eyebrow="A practical process"
        invert
        title={
          <>
            Less mystery
            <br />
            <em>More momentum</em>
          </>
        }
        copy="The process keeps decisions visible and gives every stage a reason to exist."
      />
      <div className="process-grid">
        {process.map((step) => (
          <article key={step.number} data-reveal>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
