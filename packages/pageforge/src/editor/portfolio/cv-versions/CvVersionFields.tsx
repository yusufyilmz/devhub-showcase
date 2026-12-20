"use client";
import {
  type CvLayout,
  cvLayouts,
  normalizeCvProfile,
  type PortfolioLanguage,
} from "@internal/types";
import { CvVersionFields as Fields } from "@mydevstudio/ui/portfolio";

import { FieldVisibilityEditor } from "../FieldVisibilityEditor";
import type { CvVersionFieldsProps } from "./types";
export function CvVersionFields({ variant, onChange }: CvVersionFieldsProps) {
  const profile = variant.profile;
  const update = (change: Partial<typeof profile>) =>
    onChange({ ...variant, profile: normalizeCvProfile({ ...profile, ...change }) });
  return (
    <Fields
      items={[
        ...profile.experiences.map(({ id, company, position }) => ({
          action: `Exclude experience: ${company}`,
          key: `experience-${id}`,
          label: `${position} · ${company}`,
          onExclude: () =>
            update({ experiences: profile.experiences.filter((entry) => entry.id !== id) }),
        })),
        ...profile.projects.map(({ id, name }) => ({
          action: `Exclude project: ${name}`,
          key: `project-${id}`,
          label: name,
          onExclude: () =>
            update({ projects: profile.projects.filter((entry) => entry.id !== id) }),
        })),
        ...profile.education.map(({ id, institution, degree }) => ({
          action: `Exclude education: ${institution}`,
          key: `education-${id}`,
          label: `${degree} · ${institution}`,
          onExclude: () =>
            update({ education: profile.education.filter((entry) => entry.id !== id) }),
        })),
        ...profile.languages.map(({ id, language }) => ({
          action: `Exclude language: ${language}`,
          key: `language-${id}`,
          label: language,
          onExclude: () =>
            update({ languages: profile.languages.filter((entry) => entry.id !== id) }),
        })),
        ...Object.keys(profile.skills).map((group) => ({
          action: `Exclude skills: ${group}`,
          key: `skills-${group}`,
          label: group,
          onExclude: () =>
            update({
              skills: Object.fromEntries(
                Object.entries(profile.skills).filter(([key]) => key !== group),
              ),
            }),
        })),
      ]}
      language={profile.cvLanguage ?? "en"}
      layout={profile.cvLayout ?? "classic"}
      layouts={cvLayouts}
      name={variant.name}
      onLanguageChange={(cvLanguage) => update({ cvLanguage: cvLanguage as PortfolioLanguage })}
      onLayoutChange={(cvLayout) => update({ cvLayout: cvLayout as CvLayout })}
      onMoveUp={(index) => {
        const order = [...variant.order];
        const previous = order[index - 1];
        const current = order[index];
        if (previous === undefined || current === undefined) return;
        order[index - 1] = current;
        order[index] = previous;
        onChange({ ...variant, order });
      }}
      onNameChange={(name) => onChange({ ...variant, name })}
      onSummaryChange={(summary) => update({ summary })}
      onTitleChange={(title) => update({ title })}
      order={variant.order}
      summary={profile.summary}
      title={profile.title}
    >
      <FieldVisibilityEditor
        onChange={(next) => update({ cvFields: next.cvFields, cvSettings: next.cvSettings })}
        profile={profile}
        surfaces={["cv"]}
      />
    </Fields>
  );
}
