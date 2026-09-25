import type { LicenseOption, PersonaDirection } from "@/types/content";

export const personaDirections: PersonaDirection[] = [
  {
    initials: "MS",
    title: "Freelancer",
    copy: "Layanan dan hasil pilihan",
  },
  {
    initials: "RP",
    title: "Fresh graduate",
    copy: "Kemampuan dan cara berpikir project",
  },
  {
    initials: "NW",
    title: "Creative professional",
    copy: "Cerita dan karya visual yang personal",
  },
];

export const licenseOptions: LicenseOption[] = [
  {
    title: "Guided setup",
    copy: "Website jadi yang dibentuk dan diluncurkan bersama kamu.",
  },
  {
    title: "Custom direction",
    copy: "Hasil yang lebih khas dengan sistem ini sebagai titik awal.",
  },
  {
    title: "Source handover",
    copy: "Source project yang rapi dan panduan setup untuk kontrol jangka panjang.",
  },
];

export const randFolioUrl =
  (import.meta.env.VITE_RANDFOLIO_URL as string | undefined) ||
  "/products#randfolio";
