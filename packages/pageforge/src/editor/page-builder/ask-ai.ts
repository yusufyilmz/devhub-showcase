import type { PageForgeSectionDraft } from "@internal/types/page";

import { applySectionCommands } from "../../document/sections/commands";

// One version that the server prepared. The ticket is opaque: only the server reads it.
export type AskAiOption = {
  heading: string;
  missingFacts: string[];
  summary: string;
  ticket: string;
};
export type AskAiFailure = { error: "changed" | "unavailable" };
export type AskAiUndo = {
  // The section exactly as it was before the owner used a version.
  before: PageForgeSectionDraft;
  heading: string;
  sectionId: string;
};

// Only the heading of the selected section changes. Other unsaved edits stay as they are.
export function applyHeading(section: PageForgeSectionDraft, heading: string) {
  return applySectionCommands(section, [{ fields: { header: { title: heading } }, type: "set" }]);
}

// A stale draft invalidates every version, even ones that were prepared before the change.
export function collectOptions(results: readonly (AskAiOption | AskAiFailure)[]) {
  const options = results.filter((result): result is AskAiOption => "ticket" in result);
  if (results.some((result) => "error" in result && result.error === "changed")) {
    return { error: "changed" as const, options: [] };
  }
  if (options.length === 0) return { error: "unavailable" as const, options: [] };
  return { options };
}

// Undo is one step, and only while the owner has not changed the heading since.
export function canUndo(undo: AskAiUndo | undefined, section: PageForgeSectionDraft) {
  return !!undo && undo.sectionId === section.id && section.document.header?.title === undo.heading;
}
