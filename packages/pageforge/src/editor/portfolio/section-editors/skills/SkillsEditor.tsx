"use client";
import { useState } from "react";

import { SkillsFields } from "@mydevstudio/ui/portfolio/controls";

import type { PortfolioEditorProps } from "../../types";

export function SkillsEditor({ profile, onChange }: PortfolioEditorProps) {
  const [error, showError] = useState("");
  return (
    <SkillsFields
      error={error}
      groups={profile.skills}
      onAdd={() => {
        let n = 1;
        while (profile.skills[`Skill group ${n}`]) n++;
        onChange({
          ...profile,
          skills: { ...profile.skills, [`Skill group ${n}`]: [] },
        });
      }}
      onChange={(name, value) =>
        onChange({ ...profile, skills: { ...profile.skills, [name]: value } })
      }
      onRemove={(name) =>
        onChange({
          ...profile,
          skills: Object.fromEntries(
            Object.entries(profile.skills).filter(([key]) => key !== name),
          ),
        })
      }
      onRename={(name, next) => {
        if (
          !next ||
          ["__proto__", "constructor", "prototype"].includes(next) ||
          (next !== name && next in profile.skills)
        ) {
          showError("Choose a unique, non-empty group name.");
          return;
        }
        showError("");
        onChange({
          ...profile,
          skills: Object.fromEntries(
            Object.entries(profile.skills).map(([key, value]) => [
              key === name ? next : key,
              value,
            ]),
          ),
        });
      }}
    />
  );
}
