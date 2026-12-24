import { z } from "zod";

import {
  pageForgeIdSchema as id,
  type PageForgeSectionDraft,
  pageForgeSectionDraftSchema,
  pageForgeSectionFieldsSchema,
} from "@internal/types/page";

import { sectionCapabilities } from "./capabilities";
import { type SectionCommand, sectionCommandBatchSchema } from "./command-schema";
import { applySectionCommands } from "./commands";
import { blockTextNames } from "./copy-fields";
import { serializeSection } from "./documents";
import { checkSectionReferences, type SectionResources } from "./identity";
import { pageTargetSchema } from "./insertion";
import { findNode } from "./tree";

const target = pageTargetSchema.extend({
  ownerId: id,
  placementId: id,
  sectionId: id,
  selection: z.union([
    z.enum(["section", "header.title", "header.description"]),
    // One text of one block. Block IDs have no dots.
    z.templateLiteral([z.uuid(), ".", z.enum(blockTextNames)]),
    pageForgeSectionFieldsSchema.keyof(),
    id,
  ]),
});
export const sectionRequestSchema = z.strictObject({
  commands: sectionCommandBatchSchema,
  registryVersion: z.literal(sectionCapabilities.version),
  requestId: id,
  schemaVersion: z.literal(sectionCapabilities.schemaVersion),
  target,
});

/** Construct from verified host data at review and again at acceptance. Never read eligibility from a proposal. */
export type SectionHost = SectionResources & {
  target: z.output<typeof target>;
  commands: readonly SectionCommand["type"][];
};
export type SectionProposal = {
  request: z.output<typeof sectionRequestSchema>;
  before: PageForgeSectionDraft;
  after: PageForgeSectionDraft;
};

function matchesSelection(selection: string, command: SectionCommand) {
  if (selection === "section") return true;
  if (selection === "header.title" || selection === "header.description") {
    const field = selection === "header.title" ? "title" : "description";
    return (
      command.type === "set" &&
      Object.keys(command.fields).length === 1 &&
      command.fields.header?.[field] !== undefined &&
      Object.keys(command.fields.header).length === 1
    );
  }
  const [blockId, text] = selection.split(".");
  if (text) {
    return (
      command.type === "update" &&
      command.id === blockId &&
      // The kind and the chosen text, nothing else.
      Object.keys(command.changes).length === 2 &&
      text in command.changes
    );
  }
  switch (command.type) {
    case "set":
      return Object.keys(command.fields).every((key) => key === selection);
    case "reset":
      return command.field === selection;
    case "visibility":
      return command.slot === selection;
    case "insert":
      return command.parentId === selection;
    case "insert-item":
      return command.ownerId === selection;
    case "update":
    case "reset-node":
    case "layout":
    case "replace-item":
      return command.id === selection;
    default:
      return false;
  }
}

export function reviewSectionProposal(
  host: SectionHost,
  source: PageForgeSectionDraft,
  input: unknown,
): SectionProposal {
  const request = sectionRequestSchema.parse(input);
  const current = target.parse(host.target);
  const before = pageForgeSectionDraftSchema.parse(source);
  if (current.sectionId !== before.id || JSON.stringify(request.target) !== JSON.stringify(current))
    throw new RangeError("Stale section target");
  for (const command of request.commands) {
    if (!host.commands.includes(command.type) || !matchesSelection(current.selection, command))
      throw new RangeError("Command outside selection");
    if (command.type === "insert" && command.parentId !== null && current.selection !== "section")
      findNode(before, command.parentId);
  }
  const after = applySectionCommands(before, request.commands);
  checkSectionReferences(after, host);
  if (JSON.stringify(before) === JSON.stringify(after)) throw new RangeError("No change to review");
  return { after, before, request };
}

/** Replay from the trusted draft. The host uses requestId and revision for atomic persistence. */
export function acceptSectionProposal(
  host: SectionHost,
  source: PageForgeSectionDraft,
  proposal: SectionProposal,
) {
  const replay = reviewSectionProposal(host, source, proposal.request);
  // Storage may reorder object keys. Decode the stored snapshots in the same schema
  // order as the validated replay, preserving the authored order of every list.
  if (
    JSON.stringify(replay.before) !== serializeSection(proposal.before) ||
    JSON.stringify(replay.after) !== serializeSection(proposal.after)
  )
    throw new RangeError("Review the updated draft");
  return replay.after;
}
