"use client";

import "./experience-folders.css";

import type { CSSProperties } from "react";
import { useMemo, useState } from "react";

import type { ExperienceWithCompanyProjectAndSkills } from "@shared/lib/types";

import { ExperienceItem } from "./ExperienceItem";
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
  const orderedExperiences = useMemo(
    () => [...experiences].sort(compareExperienceDates),
    [experiences],
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activeIndex = Math.max(
    0,
    orderedExperiences.findIndex(({ id }) => id === selectedId),
  );

  if (orderedExperiences.length === 0) return null;
  const frontSlot = orderedExperiences.length - 1;

  return (
    <ol
      aria-label="Experience folders"
      className="experience-folders"
      data-direction={direction}
      style={{ "--folder-count": orderedExperiences.length } as CSSProperties}
    >
      {orderedExperiences.map((experience, index) => {
        const active = index === activeIndex;
        let slot = frontSlot - index;
        // Close the gap left by the selected header while preserving keyboard order.
        if (direction === "vertical") {
          if (active) slot = frontSlot;
          else if (index < activeIndex) slot -= 1;
        }

        return (
          <ExperienceItem
            active={active}
            direction={direction}
            experience={experience}
            index={slot}
            key={experience.id}
            language={language}
            onActivate={() => setSelectedId(experience.id)}
            total={orderedExperiences.length}
          />
        );
      })}
    </ol>
  );
}
