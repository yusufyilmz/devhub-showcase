import type { PortfolioLanguage } from "../portfolio/languages";
import type { sectionRenderers } from "./RenderSection";

export type AuthorableSectionType = keyof typeof sectionRenderers;

export type SectionOptions = {
  background?: {
    kind: "video" | "gif";
    url: string;
    poster?: string;
    position?: "center" | "top" | "bottom";
    overlay?: "soft" | "strong";
  };
  description?: string;
  layout?: string;
  alignment?: "left" | "center" | "right";
  columns?: 1 | 2 | 3 | 4;
  email?: string;
  actionUrl?: string;
  latitude?: number;
  longitude?: number;
  mediaUrl?: string;
  posterUrl?: string;
};

export type SectionContentItem = {
  id: string;
  title: string;
  body: string;
  url: string;
  value?: string;
  period?: string;
  details?: string[];
  featureIcon?: "filter" | "bookmark" | "link";
  code?: string;
  captionsUrl?: string;
  imageUrl?: string;
};

/** Display data only. The host resolves bindings and validates stored documents. */
export type CustomSection = {
  id: string;
  title: string;
  composition?: string;
  sectionType?: AuthorableSectionType;
  options?: SectionOptions;
  renderer:
    | "list"
    | "cards"
    | "accordion"
    | "tabs"
    | "carousel"
    | "timeline"
    | "gallery"
    | "masonry"
    | "steps"
    | "text";
  visible: boolean;
  items: SectionContentItem[];
};

export type ItemMediaOptions = {
  item: CustomSection["items"][number];
  video: boolean;
  language?: SectionProps["language"];
};

export type ItemContentOptions = {
  item: CustomSection["items"][number];
  quote?: boolean;
  hideLink?: boolean;
  hideMedia?: boolean;
  hideMetadata?: boolean;
  video?: boolean;
  language?: SectionProps["language"];
};

export type SpecialViewOptions = SectionProps & { type: AuthorableSectionType };

export type SectionProps = {
  section: CustomSection;
  language?: PortfolioLanguage;
  preview?: boolean;
  anchors?: { id: string; title: string }[];
};
