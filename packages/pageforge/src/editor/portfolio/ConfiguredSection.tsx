import type { ReactNode } from "react";

import type { PortfolioProfile, PortfolioSection } from "@internal/types";
import { sectionRendererViews, selectPortfolioContent } from "@internal/types";
import { ConfiguredSectionView } from "@mystudio/ui/portfolio-sections";

type ConfiguredSectionOptions = {
  emptyState?: ReactNode;
  showEducationExample?: boolean;
  renderItemControl?: (id: string) => ReactNode;
  previewId?: string;
  profile: PortfolioProfile;
  section: PortfolioSection;
};

export function ConfiguredSection({ profile, section, ...options }: ConfiguredSectionOptions) {
  if (!section.settings.visible) return null;
  const view = sectionRendererViews[section.renderer];
  const direction = ["cards", "gallery", "list"].includes(view)
    ? profile.sectionSettings?.[section.kind]?.direction
    : undefined;
  return (
    <ConfiguredSectionView
      {...options}
      direction={direction}
      emptyEducation={!profile.education.length}
      engineer={(profile.portfolioType ?? "engineer") === "engineer"}
      kind={section.kind}
      languageCards={section.renderer === "language-cards"}
      openFirst={section.renderer === "skill-accordion"}
      profile={selectPortfolioContent(profile)}
      view={view}
    />
  );
}
