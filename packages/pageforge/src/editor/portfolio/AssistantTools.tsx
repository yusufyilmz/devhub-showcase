"use client";

import { AssistantFeedback as Feedback } from "@mydevstudio/ui/assistant-feedback";
import { AssistantFeedbackItem } from "@mydevstudio/ui/assistant-feedback-item";
import { AssistantTools as TaskFields } from "@mydevstudio/ui/portfolio/controls";

import type { AssistantFeedbackProps, AssistantToolsProps } from "./types";
export function AssistantTools({ profile, value, onChange, disabled }: AssistantToolsProps) {
  const writing =
    value?.kind === "writing"
      ? value
      : {
          field: "summary" as const,
          kind: "writing" as const,
          length: "standard" as const,
          tone: "professional" as const,
        };
  const items =
    writing.field === "projects"
      ? profile.projects.map((item) => ({ id: item.id, title: item.name }))
      : profile.experiences.map((item) => ({
          id: item.id,
          title: `${item.position} · ${item.company}`,
        }));
  return (
    <TaskFields
      disabled={disabled}
      items={items}
      kind={value?.kind ?? "edit"}
      onFieldChange={(field) => onChange({ ...writing, field, itemId: undefined })}
      onItemChange={(itemId) => onChange({ ...writing, itemId })}
      onKindChange={(kind) =>
        onChange(kind === "edit" ? undefined : kind === "feedback" ? { kind: "feedback" } : writing)
      }
      onLengthChange={(length) => onChange({ ...writing, length })}
      onToneChange={(tone) => onChange({ ...writing, tone })}
      writing={writing}
    />
  );
}

const destinations: Record<string, string> = {
  appearance: "Appearance",
  customSections: "Custom sections",
  education: "Education",
  experiences: "Experience",
  languages: "Languages",
  portfolioType: "Layout",
  projects: "Projects",
  skills: "Skills",
};
export function AssistantFeedback({ feedback, onNavigate, editorHref }: AssistantFeedbackProps) {
  return (
    <Feedback aria-label="Portfolio feedback">
      {feedback.map((item) => (
        <AssistantFeedbackItem
          editHref={editorHref}
          editLabel={onNavigate ? `Edit ${item.field}` : `Open editor to review ${item.field}`}
          field={item.field}
          issue={item.issue}
          key={`${item.field}:${item.issue}`}
          onEdit={onNavigate ? () => onNavigate(destinations[item.field] ?? "Profile") : undefined}
          recommendation={item.recommendation}
          resolution={item.needsInput ? "needs-input" : "supported"}
          resolutionLabel={
            item.needsInput ? undefined : "Supported improvement; review any proposed edit below"
          }
        />
      ))}
    </Feedback>
  );
}
