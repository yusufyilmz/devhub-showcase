import type { ReactNode } from "react";

import type {
  CustomSection,
  PortfolioLanguage,
  PortfolioProfile,
  PortfolioSection,
  SectionRendererId,
} from "@shared/types";

import type { SectionItem } from "../frame/types";

export type ConfiguredSectionOptions = {
  emptyState?: ReactNode;
  showEducationExample?: boolean;
  renderItemControl?: (id: string) => ReactNode;
  previewId?: string;
  profile: PortfolioProfile;
  section: PortfolioSection;
};

export type SectionViewOptions = {
  renderer: SectionRendererId;
  items: SectionItem[];
  label: string;
};
export type CustomPortfolioSectionOptions = {
  section: CustomSection;
  language?: PortfolioLanguage;
};

export type CustomViewOptions = {
  columns?: NonNullable<CustomSection["options"]>["columns"];
  renderer: CustomSection["renderer"];
  items: SectionItem[];
  label: string;
};
