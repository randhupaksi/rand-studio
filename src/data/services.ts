import type { ServiceOffering } from "@/types/content";

export const services: ServiceOffering[] = [
  {
    number: "01",
    title: "Template setup",
    summary:
      "A focused personal website built from a proven foundation, then shaped around your own story and work.",
    bestFor:
      "People who want to launch clearly without starting from a blank page.",
    includes: [
      "Content direction",
      "Template personalization",
      "Responsive quality check",
      "Launch handoff",
    ],
    accent: "lime",
  },
  {
    number: "02",
    title: "Custom website",
    summary:
      "A distinct website direction for work that needs its own structure, visual language, and interaction.",
    bestFor:
      "Independent professionals with a specific offer, audience, or body of work.",
    includes: [
      "Discovery and direction",
      "Custom interface design",
      "Frontend development",
      "Launch support",
    ],
    accent: "violet",
  },
  {
    number: "03",
    title: "Website strategy",
    summary:
      "A clarity session that turns scattered ideas into a useful website narrative and practical page plan.",
    bestFor:
      "People who know they need a site but are not ready to design or build yet.",
    includes: [
      "Positioning review",
      "Audience and goal mapping",
      "Content hierarchy",
      "Recommended next step",
    ],
    accent: "blue",
  },
  {
    number: "04",
    title: "Source handover",
    summary:
      "A documented source-code package for clients who need long-term ownership and technical flexibility.",
    bestFor:
      "Teams or individuals with their own developer or future product roadmap.",
    includes: [
      "Clean project source",
      "Setup notes",
      "Deployment guidance",
      "Ownership terms",
    ],
    accent: "coral",
  },
  {
    number: "05",
    title: "Maintenance",
    summary:
      "Ongoing care for updates, small improvements, and the details that keep a website useful after launch.",
    bestFor:
      "Clients who prefer a reliable partner instead of managing every change alone.",
    includes: [
      "Content updates",
      "Interface refinements",
      "Technical checks",
      "Agreed support window",
    ],
    accent: "pink",
  },
];
