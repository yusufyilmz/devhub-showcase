import type { PageForgeSectionDraft } from "@internal/types/page";

import { applySectionCommands } from "../../document/sections/commands";
import { type BlockTextName, blockTexts } from "../../document/sections/copy-fields";

// The text that a box asks about: a header text, or one text of a block.
export type AskAiField = "title" | "description" | { blockId: string; name: BlockTextName };

// One version that the server prepared. The ticket is opaque: only the server reads it.
export type AskAiOption = {
  body: string;
  heading: string;
  missingFacts: string[];
  summary: string;
  ticket: string;
};
export type AskAiFailure = { error: "changed" | "unavailable" };
export type AskAiUndo = {
  // The section exactly as it was before the owner used a version.
  before: PageForgeSectionDraft;
  value: string;
  sectionId: string;
};

function blockField(section: PageForgeSectionDraft, field: Exclude<AskAiField, string>) {
  return blockTexts(section).find(
    (item) => item.blockId === field.blockId && item.name === field.name,
  )?.field;
}

export function textValue(section: PageForgeSectionDraft, field: AskAiField) {
  if (typeof field === "string") return section.document.header?.[field];
  return blockField(section, field)?.value;
}

// Only the chosen text changes. Other unsaved edits stay as they are.
export function applyHeading(
  section: PageForgeSectionDraft,
  value: string,
  field: AskAiField = "title",
) {
  if (typeof field === "string")
    return applySectionCommands(section, [{ fields: { header: { [field]: value } }, type: "set" }]);
  const block = blockField(section, field);
  if (!block) throw new RangeError("Unknown text");
  return applySectionCommands(section, [block.command(value)]);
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

// Undo is one step, and only while the owner has not changed that text since.
export function canUndo(
  undo: AskAiUndo | undefined,
  section: PageForgeSectionDraft,
  field: AskAiField = "title",
) {
  return !!undo && undo.sectionId === section.id && textValue(section, field) === undo.value;
}

// Puts back the earlier text only, so later changes to the rest of the section are kept.
export function undoText(undo: AskAiUndo, section: PageForgeSectionDraft, field: AskAiField) {
  if (typeof field !== "string")
    return applyHeading(section, textValue(undo.before, field) ?? "", field);
  const next = structuredClone(section);
  next.document.header = { ...next.document.header, [field]: undo.before.document.header?.[field] };
  return next;
}
