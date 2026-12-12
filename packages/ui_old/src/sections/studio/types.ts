import type { ReactNode } from "react";

import type {
  CustomSection,
  PortfolioLanguage,
  PortfolioProfile,
  PortfolioSection,
  SectionRendererId,
} from "@shared/types";

import type { SectionItem } from "../section";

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
  preview?: boolean;
  anchors?: { id: string; title: string }[];
};

export type CustomViewOptions = {
  columns?: NonNullable<CustomSection["options"]>["columns"];
  renderer: CustomSection["renderer"];
  items: SectionItem[];
  label: string;
};

export type CustomSectionsEditorOptions = {
  focused?: boolean;
  libraryDefaultOpen?: boolean;
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};

export type SectionEditorOptions = {
  section: CustomSection;
  profile: PortfolioProfile;
  onChange: (section: CustomSection) => void;
  onDuplicate?: () => void;
  onRemove: () => void;
};

export type SectionOrderEditorOptions = {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};

export type SectionSettingsEditorOptions = {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};

export type SectionTemplatesEditorOptions = {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};
