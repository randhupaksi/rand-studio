import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  aside?: string;
}

export function PageHero({ eyebrow, title, intro, aside }: PageHeroProps) {
  return (
    <section className="page-hero section-pad">
      <div>
        <p className="eyebrow" data-hero-reveal>
          {eyebrow}
        </p>
        <h1 data-hero-reveal>{title}</h1>
      </div>
      <div className="page-hero-copy" data-hero-reveal>
        <p>{intro}</p>
        {aside && <span>{aside}</span>}
      </div>
    </section>
  );
}
