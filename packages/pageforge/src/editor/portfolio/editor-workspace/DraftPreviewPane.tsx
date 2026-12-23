"use client";

import {
  formatPortfolioPeriod,
  getPortfolioCopy,
  type PortfolioProfile,
  projectPublicProfile,
} from "@internal/types";
import { CvContentPreview } from "@mystudio/ui/cv";
import { DraftPreviewPane as PreviewPane } from "@mystudio/ui/editor-workspace";

import type { DraftPreviewPaneProps } from "./types";

export function DraftPreviewPane({
  profile,
  downloadHref,
  children,
  showSavedDownload = true,
}: DraftPreviewPaneProps) {
  return (
    <PreviewPane
      cv={<ProjectedCv profile={profile} />}
      downloadHref={showSavedDownload ? downloadHref : undefined}
    >
      {children}
    </PreviewPane>
  );
}

function ProjectedCv({ profile }: { profile: PortfolioProfile }) {
  const cv = projectPublicProfile(profile, "cv");
  const settings = profile.cvSettings;
  const contact = [
    cv.location,
    settings?.showEmail !== false && cv.email,
    settings?.showPhone !== false && cv.phone,
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <CvContentPreview
      contact={contact}
      education={cv.education.map(({ id, institution, degree, field, start, end }) => ({
        degree,
        field,
        id,
        institution,
        period: formatPortfolioPeriod(start, end, profile.cvLanguage),
      }))}
      experienceLabel={getPortfolioCopy(profile.cvLanguage).experience}
      experiences={cv.experiences.map(({ id, company, position, start, end, achievements }) => ({
        achievements,
        company,
        id,
        period: formatPortfolioPeriod(start, end, profile.cvLanguage),
        position,
      }))}
      languages={settings?.includeLanguages === false ? [] : cv.languages}
      name={cv.name}
      projects={
        settings?.includeProjects === false ? [] : cv.projects.filter((item) => item.public)
      }
      skills={cv.skills}
      summary={cv.summary}
      title={cv.title}
    />
  );
}
