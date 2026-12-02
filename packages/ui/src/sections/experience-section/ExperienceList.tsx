"use client";

import { useMemo } from "react";

import { getPortfolioCopy } from "@shared/config";
import type { ExperienceWithCompanyProjectAndSkills } from "@shared/lib/types";

import { FolderStack } from "../../display/folder-stack";
import { createExperienceFolder } from "./ExperienceItem";
import type { ExperienceListProps } from "./types";

/** A current role comes first; otherwise, show the latest role by start date. */
function compareExperienceDates(
  a: ExperienceWithCompanyProjectAndSkills,
  b: ExperienceWithCompanyProjectAndSkills,
) {
  const aCurrent = !a.finishedAt;
  const bCurrent = !b.finishedAt;
  if (aCurrent !== bCurrent) return aCurrent ? -1 : 1;

  const byStartDate = Date.parse(b.startedAt) - Date.parse(a.startedAt);
  if (!Number.isNaN(byStartDate) && byStartDate !== 0) return byStartDate;

  return Date.parse(b.finishedAt || b.startedAt) - Date.parse(a.finishedAt || a.startedAt);
}

export function ExperienceList({
  experiences = [],
  direction = "vertical",
  language = "en",
}: ExperienceListProps) {
  const entries = useMemo(
    () =>
      [...experiences]
        .sort(compareExperienceDates)
        .map((entry) => createExperienceFolder(entry, language)),
    [experiences, language],
  );

  return (
    <FolderStack
      direction={direction}
      entries={entries}
      label="Experience folders"
      resetLabel={getPortfolioCopy(language).resetExperienceOrder}
    />
  );
}
