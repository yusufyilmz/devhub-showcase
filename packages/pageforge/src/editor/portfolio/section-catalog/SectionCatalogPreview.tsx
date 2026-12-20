import { authorableSections } from "@internal/types";
import {
  SectionCatalogPreview as Preview,
  type SectionPreviewKind,
} from "@mydevstudio/ui/portfolio/catalog";

import type { SectionExampleId, viewOnlySectionExamples } from "./preview-examples";

/** A thumbnail for the catalog card. The selected card uses the real section renderer. */
const previewKindByView = {
  about: "text",
  accordion: "accordion",
  awards: "stats",
  cards: "cards",
  careers: "links",
  clients: "people",
  contact: "form",
  dashboard: "stats",
  gallery: "gallery",
  heading: "text",
  hero: "hero",
  links: "links",
  list: "links",
  map: "map",
  menu: "links",
  newsletter: "form",
  posts: "cards",
  pricing: "pricing",
  profile: "people",
  projects: "gallery",
  property: "gallery",
  quotes: "quote",
  shop: "cards",
  skills: "skills",
  statistics: "stats",
  steps: "steps",
  tabs: "tabs",
  team: "people",
  text: "text",
  timeline: "timeline",
  toc: "links",
  video: "video",
} as const;

const viewOnlyKinds = {
  "about-me": "text",
  cv: "links",
  education: "timeline",
  experience: "timeline",
  languages: "links",
  "portfolio-projects": "gallery",
  referrals: "quote",
  skills: "skills",
  summary: "hero",
} satisfies Record<keyof typeof viewOnlySectionExamples, SectionPreviewKind>;

export function SectionCatalogPreview({ type }: { type: SectionExampleId }) {
  const kind =
    type in authorableSections
      ? previewKindByView[authorableSections[type as keyof typeof authorableSections].view]
      : viewOnlyKinds[type as keyof typeof viewOnlyKinds];

  return <Preview kind={kind} />;
}
