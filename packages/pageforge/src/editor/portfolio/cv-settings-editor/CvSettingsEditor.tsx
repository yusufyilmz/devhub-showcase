"use client";
import { cvLayouts } from "@internal/types";
import { CvSettingsEditor as Settings } from "@mydevstudio/ui/portfolio";

import type { PortfolioEditorProps } from "../types";

const defaults = {
  fontSize: 9,
  includeLanguages: true,
  includeProjects: true,
  pageSize: "A4",
  showEmail: true,
  showPhone: true,
} satisfies NonNullable<PortfolioEditorProps["profile"]["cvSettings"]>;

export function CvSettingsEditor({ profile, onChange }: PortfolioEditorProps) {
  const settings = profile.cvSettings ?? defaults;
  const update = (change: Partial<NonNullable<PortfolioEditorProps["profile"]["cvSettings"]>>) =>
    onChange({
      ...profile,
      cvFields: {
        ...profile.cvFields,
        ...(change.showEmail === undefined ? {} : { email: change.showEmail }),
        ...(change.showPhone === undefined ? {} : { phone: change.showPhone }),
      },
      cvSettings: { ...settings, ...change },
    });

  return (
    <Settings
      layout={profile.cvLayout ?? "classic"}
      layouts={cvLayouts}
      onChange={update}
      onLayoutChange={(value) => {
        const layout = cvLayouts.find(({ id }) => id === value);
        if (layout) onChange({ ...profile, cvLayout: layout.id });
      }}
      settings={{
        ...settings,
        showEmail: settings.showEmail && profile.cvFields?.email !== false,
        showPhone: settings.showPhone && profile.cvFields?.phone !== false,
      }}
    />
  );
}
