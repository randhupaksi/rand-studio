import type { LicenseOption, PersonaDirection } from "@/types/content";

export const personaDirections: PersonaDirection[] = [
  {
    initials: "MS",
    title: "Freelancer",
    copy: "Services and selected outcomes",
  },
  {
    initials: "RP",
    title: "Fresh graduate",
    copy: "Capability and project thinking",
  },
  {
    initials: "NW",
    title: "Creative professional",
    copy: "Narrative and visual authorship",
  },
];

export const licenseOptions: LicenseOption[] = [
  {
    title: "Guided setup",
    copy: "A finished website shaped and launched with you.",
  },
  {
    title: "Custom direction",
    copy: "A more distinct result using the system as a starting point.",
  },
  {
    title: "Source handover",
    copy: "Clean project source and setup guidance for long-term control.",
  },
];

export const randFolioUrl =
  (import.meta.env.VITE_RANDFOLIO_URL as string | undefined) ||
  "/products#randfolio";
