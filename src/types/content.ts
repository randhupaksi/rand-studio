export type ServiceAccent = "lime" | "violet" | "blue" | "coral" | "pink";

export interface NavigationItem {
  label: string;
  to: string;
}

export interface ServiceOffering {
  number: string;
  slug: string;
  title: string;
  summary: string;
  detailIntro: string;
  bestFor: string;
  includes: string[];
  process: Array<{
    title: string;
    copy: string;
  }>;
  preparation: string[];
  scopeNote: string;
  accent: ServiceAccent;
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  copy: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProofPoint {
  label: string;
  value: string;
  copy: string;
}

export interface StudioPrinciple {
  title: string;
  copy: string;
}

export interface BriefData {
  name: string;
  email: string;
  projectType: string;
  goal: string;
  audience: string;
  material: string;
  timeline: string;
  budget: string;
}
