import { z } from "zod";

import {
  type PageForgePageDraft as Page,
  pageForgeIdSchema,
  pageForgePageDraftSchema,
} from "@internal/types/page";

import { applyGroupEdits, type GroupEdit } from "./group-edits";
import { createStartingLayout, startingLayouts, startingSections } from "./starting-layout";

const copy = {
  missingFacts: z.array(z.string().max(240)).max(12),
  summary: z.string().trim().min(1).max(500),
};
const spacing = z.enum(["none", "tight", "normal", "roomy"]);
const operation = z.union([
  z.strictObject({ rowId: z.uuid(), slotId: z.uuid().nullable(), type: z.literal("pin") }),
  z.strictObject({ rowId: z.uuid(), type: z.literal("gap"), value: spacing }),
  z.strictObject({
    rowId: z.uuid(),
    type: z.literal("width"),
    value: z.enum(["bleed", "reading", "contained"]),
  }),
  z.strictObject({ placementId: z.uuid(), type: z.literal("padding"), value: spacing }),
  z.strictObject({
    device: z.enum(["desktop", "tablet", "phone"]),
    placementId: z.uuid(),
    type: z.literal("visibility"),
    visible: z.boolean(),
  }),
]);

export const pageCreateWire = z.strictObject({
  ...copy,
  kind: z.literal("page-create"),
  layout: z.enum(startingLayouts),
  sections: z.array(z.enum(startingSections)).min(1).max(startingSections.length),
});
export const pageEditWire = z.strictObject({
  ...copy,
  kind: z.literal("page-edit"),
  operations: z.array(operation).min(1).max(12),
});

export const pageLayoutInput = z.strictObject({
  prompt: z.string().trim().min(1).max(4000),
  requestId: pageForgeIdSchema,
  revision: z.int().nonnegative(),
  rowId: pageForgeIdSchema.optional(),
});
type Failure = { error: "unavailable" | "changed" | "quota" };
export type PageLayoutProposal = {
  before: Page;
  after: Page;
  summary: string;
  missingFacts: string[];
  ticket: string;
  requestId: string;
  rowId?: string;
};
export type PageLayoutAssistant = {
  propose(input: z.output<typeof pageLayoutInput>): Promise<PageLayoutProposal | Failure>;
  accept(ticket: string): Promise<{ page: Page } | Failure>;
};

function selectedRows(page: Page, rowId?: string) {
  const rows = page.document.groups;
  if (!rowId) return rows;
  const row = rows.find((item) => item.id === rowId);
  if (!row) throw new RangeError("The selected row no longer exists");
  return [row];
}

/** No authored prose, links, media URLs or unselected rows go to the layout provider. */
export function pageLayoutOutline(page: Page, rowId?: string) {
  const kinds = new Map(
    page.sections.map(({ id, document }) => [
      id,
      document.kind === "composition"
        ? (startingSections.find(
            (name) =>
              name === document.name ||
              name.toLowerCase().replaceAll(" ", "-") === document.preset?.key,
          ) ?? document.kind)
        : document.kind,
    ]),
  );
  return selectedRows(page, rowId).map(({ id, slots, pinSlotId, width, gap }) => ({
    gap,
    id,
    pinSlotId,
    slots: slots.map(({ id, placements }) => ({
      id,
      placements: placements.map(({ id, sectionId, presentation, visibility }) => ({
        id,
        kind: kinds.get(sectionId),
        padding: presentation.padding,
        visibility,
      })),
    })),
    width,
  }));
}

function toManualEdit(
  page: Page,
  rowId: string | undefined,
  op: z.output<typeof operation>,
): GroupEdit {
  const rows = selectedRows(page, rowId);
  if ("rowId" in op) {
    const row = rows.find((item) => item.id === op.rowId);
    if (!row) throw new RangeError("Row outside the selected scope");
    if (op.type === "pin") {
      if (
        row.slots.length !== 2 ||
        (op.slotId !== null && !row.slots.some((slot) => slot.id === op.slotId))
      )
        throw new RangeError("Select a column in this row");
      return { changes: { pinSlotId: op.slotId ?? undefined }, rowId: row.id, type: "layout" };
    }
    return {
      changes: op.type === "gap" ? { gap: op.value } : { width: op.value },
      rowId: row.id,
      type: "layout",
    };
  }
  const placement = rows
    .flatMap((row) => row.slots)
    .flatMap((slot) => slot.placements)
    .find((item) => item.id === op.placementId);
  if (!placement) throw new RangeError("Placement outside the selected scope");
  if (op.type === "visibility")
    return {
      placementId: placement.id,
      type: "visibility",
      visibility: { ...placement.visibility, [op.device]: op.visible },
    };
  return { changes: { padding: op.value }, placementId: placement.id, type: "presentation" };
}

/** Apply only the manual editor's closed command set to a private copy. */
export function reviewPageLayout(
  source: Page,
  rowId: string | undefined,
  raw: unknown,
  reviewedStart?: Page,
) {
  const before = pageForgePageDraftSchema.parse(source);
  const creating = !before.document.groups.length && !rowId;
  const plan = (creating ? pageCreateWire : pageEditWire).parse(raw);
  let after = before;
  if (plan.kind === "page-create") {
    const { layout, sections } = plan;
    const start =
      reviewedStart ?? createStartingLayout(before.document.title, { layout, sections }).design;
    const additions = start.document.groups.map((group) => {
      const ids = new Set(group.slots.flatMap((slot) => slot.placements.map((p) => p.sectionId)));
      return {
        group,
        sections: start.sections.filter((s) => ids.has(s.id)),
        type: "insertGroup" as const,
      };
    });
    after = applyGroupEdits(before, additions);
  } else {
    for (const op of plan.operations)
      after = applyGroupEdits(after, [toManualEdit(after, rowId, op)]);
  }
  if (JSON.stringify(before) === JSON.stringify(after))
    throw new RangeError("No changes to review");
  return { after, before, plan };
}
