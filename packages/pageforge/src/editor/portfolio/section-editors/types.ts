import type { CustomSection, PortfolioProfile } from "@internal/types";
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
