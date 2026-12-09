import type { ReactNode } from "react";

export type SectionItem = { content: ReactNode; id: string; title: string };

export type SectionSurfaceProps = {
  asChild?: boolean;
  children?: ReactNode;
  className?: string;
  eyebrow?: string;
  sectionId?: string;
  subtitle?: string;
  title?: string;
};

export type SectionFrameContext = "composed" | "standalone";
export type SectionFrameSurface = "card" | "muted" | "plain";
export type SectionFrameWidth = "bleed" | "contained" | "reading";
export type SectionHeadingLevel = 1 | 2 | 3;

export type SectionFrameProps = {
  children?: ReactNode;
  className?: string;
  context?: SectionFrameContext;
  heading?: ReactNode;
  id?: string;
  labelledBy?: string;
  layout?: string;
  sectionType?: string;
  surface?: SectionFrameSurface;
  width?: SectionFrameWidth;
};

export type SectionHeadingProps = {
  className?: string;
  description?: string;
  eyebrow?: string;
  id: string;
  level: SectionHeadingLevel;
  title: string;
};

export type SectionCollectionOptions = {
  items: SectionItem[];
  label: string;
  sectionId?: string;
};

export type SectionGridOptions = SectionCollectionOptions & {
  variant?: "cards" | "gallery";
};

export type SectionAccordionOptions = SectionCollectionOptions;

export type SectionTabsOptions = SectionCollectionOptions;

export type SectionCarouselOptions = SectionCollectionOptions & {
  nextLabel?: string;
  previousLabel?: string;
};

export type SectionHeaderProps = {
  badge?: string | number;
  className?: string;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  onExpandChange?: (expanded: boolean) => void;
  subtitle?: string;
  title: string;
  variant?: "card" | "minimal" | "standard";
};
