import { ArrowRight } from "lucide-react";
import type { PropsWithChildren } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type ButtonTone = "lime" | "outline" | "paper";

interface ButtonLinkProps extends PropsWithChildren {
  to: string;
  tone?: ButtonTone;
  className?: string;
}

export function ButtonLink({
  to,
  children,
  tone = "lime",
  className,
}: ButtonLinkProps) {
  return (
    <Link className={cn("button", `button-${tone}`, className)} to={to}>
      {children}
      <ArrowRight size={18} />
    </Link>
  );
}
