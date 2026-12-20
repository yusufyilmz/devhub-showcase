"use client";

import { Briefcase } from "lucide-react";

import { authorableSections, type SectionSourceField } from "@internal/types";
import { SourcePicker } from "@mydevstudio/ui/source-picker";

import type { SourceEditorOptions } from "./types";

export function SourceEditor({ section, type, onChange, sourceItems }: SourceEditorOptions) {
  const fields: readonly SectionSourceField[] = authorableSections[type].sources;
  const source = section.source;
  return (
    <SourcePicker
      itemIds={source?.itemIds}
      items={source ? sourceItems?.[source.field] : undefined}
      note={
        source?.field === "projects"
          ? "Private projects stay hidden on your public page."
          : undefined
      }
      onItemIdsChange={(itemIds) => {
        if (source) onChange({ ...section, source: { ...source, itemIds } });
      }}
      onSourceChange={(field) =>
        onChange({ ...section, source: field ? { field, type: "profile" } : undefined })
      }
      options={fields.map((field) => ({
        icon: field === "projects" ? <Briefcase /> : undefined,
        id: field,
        label: field.charAt(0).toUpperCase() + field.slice(1),
      }))}
      source={source?.field}
    />
  );
}
