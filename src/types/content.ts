export type ServiceAccent = "lime" | "violet" | "blue" | "coral" | "pink";

export interface NavigationItem {
  label: string;
  to: string;
}

export interface ServiceOffering {
  number: string;
  title: string;
  summary: string;
  bestFor: string;
  includes: string[];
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

export interface PersonaDirection {
  initials: string;
  title: string;
  copy: string;
}

export interface LicenseOption {
  title: string;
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
