import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { faqs } from "@/data/faq";

export function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Questions, answered clearly"
        title={
          <>
            Useful details
            <br />
            <em>before you commit</em>
          </>
        }
        intro="The practical boundaries behind scope, ownership, content, and launch."
      />
      <section className="faq-section section-pad paper-section">
        <div className="faq-aside">
          <span>01 / FAQ</span>
          <h2>Clear answers</h2>
          <p>
            If your situation is different, the brief is the right place to add
            context.
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <details key={item.question} data-reveal>
              <summary>
                <span>0{index + 1}</span>
                {item.question}
                <span className="faq-icon" aria-hidden="true">
                  +
                </span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="scope-note section-pad coral-section">
        <SectionIntro
          eyebrow="Still deciding?"
          title={
            <>
              You do not need to choose
              <br />
              <em>the package alone</em>
            </>
          }
          copy="Describe the situation and RandStudio will recommend the most sensible starting point."
        />
        <ButtonLink to="/brief" tone="paper" reveal>
          Start a brief
        </ButtonLink>
      </section>
    </>
  );
}
