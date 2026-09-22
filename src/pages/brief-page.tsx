import { BriefExperience } from "@/components/sections/brief/brief-experience";
import { PageHero } from "@/components/ui/page-hero";

export function BriefPage() {
  return (
    <>
      <PageHero
        eyebrow="Project brief"
        title={
          <>
            Start with the questions
            <br />
            <em>that shape the right website</em>
          </>
        }
        intro="This is a fit check, not a commitment. Share what you know now; unclear parts can be handled together."
        aside="No polished presentation or technical language required."
      />
      <BriefExperience />
    </>
  );
}
