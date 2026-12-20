import type { ReactNode } from "react";

import type {
  CustomSection,
  PortfolioProfile,
  PortfolioSection,
  SectionRendererId,
} from "@internal/types";

import type { SectionItem } from "../frame/types";
import type { SectionProps } from "../types";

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
export type CustomPortfolioSectionOptions = SectionProps;

export type CustomViewOptions = {
  columns?: NonNullable<CustomSection["options"]>["columns"];
  renderer: CustomSection["renderer"];
  items: SectionItem[];
  label: string;
};
