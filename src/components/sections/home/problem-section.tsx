import { SectionIntro } from "@/components/ui/section-intro";

const problems = [
  [
    "A blank page",
    "You know the work, but not how to turn it into a focused website story.",
  ],
  [
    "Too much to explain",
    "Everything feels important, so visitors are left to find the signal themselves.",
  ],
  [
    "A site that never ships",
    "Design, copy, technology, and launch become four separate problems.",
  ],
];

export function ProblemSection() {
  return (
    <section className="problem-section section-pad paper-section" id="why">
      <SectionIntro
        index="01"
        eyebrow="The actual problem"
        title={
          <>
            Your work is not unclear
            <br />
            <em>Its presentation is</em>
          </>
        }
        copy="Scattered links, unfinished case studies, and generic profiles make good work harder to understand than it should be."
      />
      <div className="problem-list">
        {problems.map(([title, copy], index) => (
          <article key={title} data-reveal>
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
