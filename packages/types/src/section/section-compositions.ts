export const sectionCompositions = {
  cta: {
    name: "Call to action",
    renderer: "cards",
    title: "Let’s work together",
  },
  custom: { name: "Custom", renderer: "list", title: "New section" },
  faq: {
    name: "FAQs",
    renderer: "accordion",
    title: "Frequently asked questions",
  },
  instagram: {
    name: "Instagram work",
    renderer: "cards",
    title: "Instagram work",
  },
  pinterest: {
    name: "Pinterest work",
    renderer: "cards",
    title: "Pinterest work",
  },
  services: { name: "Services", renderer: "cards", title: "Services" },
  statistics: {
    name: "Statistics",
    renderer: "cards",
    title: "By the numbers",
  },
  testimonials: {
    name: "Testimonials",
    renderer: "cards",
    title: "What people say",
  },
  youtube: {
    name: "YouTube work",
    renderer: "cards",
    title: "Films and videos",
  },
} as const;
export type SectionComposition = keyof typeof sectionCompositions;
export const sectionCompositionIds = [
  "custom",
  "services",
  "testimonials",
  "faq",
  "statistics",
  "cta",
  "youtube",
  "instagram",
  "pinterest",
] as const;

export { getSocialWork } from "./social-work";
