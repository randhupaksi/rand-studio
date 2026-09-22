import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionIntroProps {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  copy?: string;
  invert?: boolean;
}

export function SectionIntro({
  index,
  eyebrow,
  title,
  copy,
  invert = false,
}: SectionIntroProps) {
  return (
    <div className={cn("section-intro", invert && "is-invert")} data-reveal>
      <div className="section-kicker">
        {index && <span>{index}</span>}
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}
