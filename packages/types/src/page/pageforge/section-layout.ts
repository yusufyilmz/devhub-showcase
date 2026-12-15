import { z } from "zod";

import { pageLimits } from "../document/types";
import { pageForgeIdSchema as id } from "./schema";

/** Independent of the section document. A placement may appear in one leaf per page. */
export const pageForgeLayoutLimits = {
  depth: 6,
  precision: 1_000_000,
  slots: pageLimits.placementsPerPage,
} as const;

const { depth, precision, slots } = pageForgeLayoutLimits;
const axis = z.enum(["rows", "columns"]);
const cell = z.strictObject({
  id,
  placementId: id.optional(),
  weight: z
    .number()
    .min(1 / precision)
    .max(1000)
    .refine(
      (value) => Math.round(value * precision) / precision === value,
      "Invalid weight precision",
    ),
});

export type PageForgeLayoutAxis = z.infer<typeof axis>;
export type PageForgeLayoutCell = z.infer<typeof cell> & {
  split?: { axis: PageForgeLayoutAxis; cells: PageForgeLayoutCell[] };
};

// Build a finite parser so excessive nesting stops before descending into invalid subtrees.
function cells(level: number): z.ZodType<PageForgeLayoutCell[]> {
  const split = level < depth ? z.strictObject({ axis, cells: cells(level + 1) }) : z.never();
  return z
    .array(cell.extend({ split: split.optional() }))
    .min(level ? 2 : 1)
    .max(slots)
    .refine(
      (items) =>
        items.reduce((sum, item) => sum + Math.round(item.weight * precision), 0) <=
        1000 * precision,
      "Total weight exceeds the limit",
    );
}

export const pageForgeSectionLayoutSchema = z
  .strictObject({
    rows: cells(0),
    schemaVersion: z.literal(1),
  })
  .superRefine(({ rows }, ctx) => {
    const ids = new Set<string>();
    const placements = new Set<string>();
    let leaves = 0;
    function visit(item: PageForgeLayoutCell) {
      if (ids.has(item.id)) ctx.addIssue({ code: "custom", message: "Duplicate cell ID" });
      ids.add(item.id);
      if (item.split) {
        if (item.placementId)
          ctx.addIssue({ code: "custom", message: "Only leaves can hold placements" });
        item.split.cells.forEach(visit);
      } else {
        leaves++;
        if (item.placementId) {
          if (placements.has(item.placementId))
            ctx.addIssue({ code: "custom", message: "Duplicate placement" });
          placements.add(item.placementId);
        }
      }
    }
    rows.forEach(visit);
    if (leaves > slots) ctx.addIssue({ code: "custom", message: "Too many layout slots" });
  });

export type PageForgeSectionLayout = z.infer<typeof pageForgeSectionLayoutSchema>;
