import type { PropsWithChildren } from "react";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

export function MotionScope({ children }: PropsWithChildren) {
  useGsapReveal();
  return children;
}
