import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <Link
      className={cn("brand", className)}
      to="/"
      aria-label="RandStudio home"
    >
      <span className="brand-mark">R</span>
      <span>RandStudio</span>
    </Link>
  );
}
