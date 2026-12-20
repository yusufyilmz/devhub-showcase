"use client";

import { type ReactNode, useId } from "react";

import type { CustomSection, SectionOptions } from "@internal/types";
import {
  AboutMeSection,
  CVSection,
  EducationsSection,
  ExperienceSection,
  ProjectsSection,
  ReferralSection,
  SkillSection,
  SummarySection,
} from "@mydevstudio/ui/portfolio";
import { SectionPreviewSurface } from "@mydevstudio/ui/portfolio/catalog";
import { CustomPortfolioSection } from "@mydevstudio/ui/sections";

import { ConfiguredSection } from "../ConfiguredSection";
import {
  portfolioSectionExamples as examples,
  type SectionExampleId,
  sectionExamples,
  type viewOnlySectionExamples,
} from "./preview-examples";
import type { SectionExample as SectionProps } from "./section-example";
import { createSectionExample } from "./section-example";

export type LiveSectionPreviewProps = Pick<SectionProps, "anchors" | "language"> & {
  exampleId: SectionExampleId;
  section?: SectionProps["section"];
  assetUrl?: (file: string) => string;
  embedded?: boolean;
  exampleLayout?: SectionOptions["layout"];
  /** Renders the same content with another supported layout. */
  renderer?: CustomSection["renderer"];
};

const viewOnly: Record<keyof typeof viewOnlySectionExamples, () => ReactNode> = {
  "about-me": () => <AboutMeSection profile={examples.profile} />,
  cv: () => <CVSection />,
  education: () => <EducationsSection educations={[examples.education]} />,
  experience: () => <ExperienceSection experiences={[examples.experience]} />,
  languages: () => (
    <ConfiguredSection
      profile={examples.profile}
      section={{
        id: "languages",
        kind: "languages",
        renderer: "language-list",
        settings: { visible: true },
        source: { field: "languages", type: "profile" },
      }}
    />
  ),
  "portfolio-projects": () => <ProjectsSection projects={[examples.project]} />,
  referrals: () => <ReferralSection referrals={[examples.referral]} />,
  skills: () => <SkillSection skills={{ Design: [examples.skill] }} />,
  summary: () => <SummarySection profile={examples.profile} />,
};

function isViewOnly(id: SectionExampleId): id is keyof typeof viewOnlySectionExamples {
  return Object.hasOwn(viewOnly, id);
}

export function LiveSectionPreview({
  exampleId,
  section,
  language,
  anchors,
  assetUrl,
  embedded = false,
  exampleLayout,
  renderer,
}: LiveSectionPreviewProps) {
  const instanceId = useId();
  const descriptor = sectionExamples.find(({ id }) => id === exampleId);
  const sample =
    !section && !isViewOnly(exampleId)
      ? createSectionExample(exampleId, "default", assetUrl)
      : undefined;
  const baseSection =
    section ??
    (sample && {
      ...sample.section,
      options: { ...sample.section.options, layout: exampleLayout },
    });
  const renderedSection = baseSection && renderer ? { ...baseSection, renderer } : baseSection;
  const previewAnchors = (anchors ?? sample?.anchors)?.map((anchor) => ({
    ...anchor,
    id: `${instanceId}-${anchor.id}`,
  }));
  const content = renderedSection ? (
    <CustomPortfolioSection
      anchors={previewAnchors}
      language={language}
      preview
      section={{ ...renderedSection, id: `custom-preview-${instanceId}` }}
    />
  ) : isViewOnly(exampleId) ? (
    viewOnly[exampleId]()
  ) : null;

  return (
    <SectionPreviewSurface
      embedded={embedded}
      label={section ? `${section.title} section preview` : `${descriptor?.name} section example`}
    >
      {content}
    </SectionPreviewSurface>
  );
}
