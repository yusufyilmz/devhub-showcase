import { type ComponentType, Fragment, type ReactNode } from "react";

import {
  type CustomSection,
  getPortfolioEntries,
  getSectionItems,
  type PortfolioEntryId,
  type PortfolioLanguage,
  type PortfolioProfile,
  portfolioSectionLabels,
  resolveSectionSource,
  type SectionRendererId,
} from "@internal/types";
import { SortableList } from "@mydevstudio/ui/sortable-list";

import { CustomPortfolioSection } from "./sections/configured/CustomPortfolioSection";
import { ConfiguredSection } from "./sections/configured/configured-section";

export type ArrangePortfolioSections = {
  disabled?: boolean;
  onChange: (visibleOrder: PortfolioEntryId[]) => void;
};
export type PortfolioCustomRenderer = ComponentType<{
  section: CustomSection;
  anchors: { id: string; title: string }[];
  language?: PortfolioLanguage;
}>;

export function RegisteredSections({
  profile,
  renderers,
  arrange,
  customSection: TypedSection = CustomPortfolioSection,
}: {
  arrange?: ArrangePortfolioSections;
  customSection?: PortfolioCustomRenderer;
  profile: PortfolioProfile;
  renderers: Partial<Record<SectionRendererId, ReactNode>>;
}) {
  const entries = getPortfolioEntries(profile);
  const engineer = !profile.portfolioType || profile.portfolioType === "engineer";
  const builtinAnchors = {
    about: engineer ? "about-me" : "about",
    education: engineer ? "educations" : "education",
    experience: engineer ? "experiences" : "experience",
    languages: "languages",
    projects: engineer ? "projects" : "work",
    skills: "skills",
  };
  const anchors = entries
    .filter((entry) => (entry.kind === "custom" ? entry.visible : entry.settings.visible))
    .map((entry) => ({
      id: entry.kind === "custom" ? entry.id : builtinAnchors[entry.kind],
      title: entry.kind === "custom" ? entry.title : portfolioSectionLabels[entry.kind],
    }));
  type Entry = (typeof entries)[number];

  function renderCustom(section: Extract<Entry, { kind: "custom" }>) {
    if (!section.visible) return null;
    const resolved = resolveSectionSource(section, profile);
    if (resolved.sectionType)
      return (
        <TypedSection anchors={anchors} language={profile.portfolioLanguage} section={resolved} />
      );
    if (!resolved.items.length) return null;
    return <CustomPortfolioSection language={profile.portfolioLanguage} section={resolved} />;
  }

  function render(section: Entry) {
    if (section.kind === "custom") return renderCustom(section);
    if (!section.settings.visible) return null;
    if (section.renderer === "language-cards") {
      return profile.languages.length > 0 ? (
        <ConfiguredSection profile={profile} section={section} />
      ) : null;
    }
    if (profile.sectionSettings?.[section.kind]?.renderer) {
      if (arrange && section.kind !== "about" && !getSectionItems(profile, section.kind).length)
        return null;
      return <ConfiguredSection profile={profile} section={section} />;
    }
    if (!Object.hasOwn(renderers, section.renderer))
      throw new Error(`Missing portfolio renderer: ${section.renderer}`);
    return renderers[section.renderer];
  }

  const sections = entries.flatMap((entry) => {
    const content = render(entry);
    if (!content) return [];
    return [
      {
        content,
        id: entry.id,
        label: entry.kind === "custom" ? entry.title : portfolioSectionLabels[entry.kind],
      },
    ];
  });
  if (!arrange) return sections.map(({ content, id }) => <Fragment key={id}>{content}</Fragment>);

  const byId = new Map<string, (typeof sections)[number]>(
    sections.map((section) => [section.id, section]),
  );
  return (
    <SortableList
      disabled={arrange.disabled}
      items={sections}
      label="Arrange portfolio sections"
      onChange={(ids) =>
        arrange.onChange(
          ids.flatMap((id) => {
            const section = byId.get(id);
            return section ? [section.id] : [];
          }),
        )
      }
      renderContent={(id) => byId.get(id)?.content}
    />
  );
}
