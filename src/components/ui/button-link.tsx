import { ArrowRight } from "lucide-react";
import type { PropsWithChildren } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type ButtonTone = "lime" | "outline" | "paper";

interface ButtonLinkProps extends PropsWithChildren {
  to: string;
  tone?: ButtonTone;
  className?: string;
  reveal?: boolean;
}

export function ButtonLink({
  to,
  children,
  tone = "lime",
  className,
  reveal = false,
}: ButtonLinkProps) {
  return (
    <Link
      className={cn("button", `button-${tone}`, className)}
      data-cta-reveal={reveal ? "" : undefined}
      to={to}
    >
      {children}
      <ArrowRight size={18} />
    </Link>
  );
}
