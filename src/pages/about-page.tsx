import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { studioPrinciples } from "@/data/about";

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About RandStudio"
        title={
          <>
            Small by structure
            <br />
            <em>Serious about the work</em>
          </>
        }
        intro="RandStudio is an independent web studio created by Randhu to connect product thinking, editorial interface design, and frontend craft."
        aside="Focused on personal websites, portfolios, and clear digital presences for people with work worth understanding."
      />
      <section className="manifesto section-pad paper-section">
        <p className="eyebrow">The premise</p>
        <h2 data-reveal>
          A website should do more than prove you exist. It should help the
          right person understand why your work matters
        </h2>
        <div className="manifesto-copy" data-reveal>
          <p>
            That requires more than adding sections to a template. The material
            needs hierarchy. The interface needs character. The final result
            needs to work on a real phone, survive real content, and give
            someone a clear next step.
          </p>
          <p>
            RandStudio stays intentionally focused so those concerns can be
            handled as one connected problem.
          </p>
        </div>
      </section>
      <section className="principles section-pad">
        <SectionIntro
          index="01"
          eyebrow="Working principles"
          invert
          title={
            <>
              The values are visible
              <br />
              <em>in the decisions</em>
            </>
          }
        />
        <div>
          {studioPrinciples.map(({ title, copy }, index) => (
            <article key={title} data-reveal>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="founder-note section-pad violet-section">
        <div>
          <p className="eyebrow">A note from Randhu</p>
          <h2>
            Built from the belief that careful work deserves careful
            presentation
          </h2>
        </div>
        <div>
          <p>
            RandStudio grew from making and refining digital products hands-on.
            It is a place to turn that craft into a focused service: helping
            people move from scattered material to a website they can
            confidently send.
          </p>
          <ButtonLink to="/brief" tone="paper" reveal>
            Tell me what you are building
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
