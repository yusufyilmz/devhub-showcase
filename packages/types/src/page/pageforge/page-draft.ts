import { z } from "zod";

import { pageKinds, pageLimits, placementWidths } from "../document/types";
import {
  pageForgeIdSchema as id,
  pageForgePageContentSchema,
  pageForgePageSchema,
  pageForgePlacementSchema,
  pageForgeSectionRegistry,
  pageForgeSectionSchema,
} from "./schema";
import {
  canvasHeight,
  pageForgeBuilderTypeSchema,
  pageForgeSectionDraftSchema,
  visitPageForgeSectionIds,
} from "./section-draft";
import {
  pageForgeDeviceVisibilitySchema,
  pageForgeSectionThemeSchema as theme,
} from "./section-presentation";

const limit = pageLimits.placementsPerPage;
const spacing = z.enum(["none", "tight", "normal", "roomy"]);
const presentation = pageForgePlacementSchema.shape.presentation;
const placement = pageForgePlacementSchema.omit({ region: true }).extend({
  presentation: presentation.extend({
    padding: spacing.optional(),
    theme: theme.optional(),
    variant: presentation.shape.variant.or(z.literal("composition")),
  }),
  visibility: pageForgeDeviceVisibilitySchema.optional(),
});
const slot = z.strictObject({
  id,
  placements: z.array(placement).max(limit),
  theme: theme.optional(),
});
const background = {
  backgroundAssetId: id.optional(),
  backgroundCrop: z.enum(["cover", "contain"]).optional(),
  backgroundMotion: z.boolean().optional(),
  backgroundOverlay: z.enum(["soft", "strong"]).optional(),
  backgroundPosition: z.enum(["center", "top", "bottom", "left", "right"]).optional(),
};
function checkBackground(
  value: { backgroundMotion?: boolean; backgroundAssetId?: string },
  ctx: z.RefinementCtx,
) {
  if (value.backgroundMotion && !value.backgroundAssetId)
    ctx.addIssue({
      code: "custom",
      message: "A motion background needs a poster",
      path: ["backgroundAssetId"],
    });
}
const group = z
  .strictObject({
    ...background,
    gap: spacing.optional(),
    id,
    leftPercent: z.number().min(1).max(99).optional(),
    minHeight: canvasHeight.or(z.enum(["half", "full"])),
    pinSlotId: id.optional(),
    slots: z.array(slot).min(1).max(2),
    surface: z.enum(["plain", "tinted", "muted", "gradient"]).optional(),
    theme: theme.optional(),
    width: z.enum(placementWidths).optional(),
  })
  .superRefine((value, ctx) => {
    checkBackground(value, ctx);
    if (value.leftPercent !== undefined && value.slots.length !== 2)
      ctx.addIssue({
        code: "custom",
        message: "A column ratio needs two slots",
        path: ["leftPercent"],
      });
    if (
      value.pinSlotId &&
      (value.slots.length !== 2 || !value.slots.some((s) => s.id === value.pinSlotId))
    )
      ctx.addIssue({ code: "custom", message: "Pin a slot in this split", path: ["pinSlotId"] });
  });

// The containing draft supplies siteId and pageId. Array order is the reading order.
const draft = z.strictObject({
  document: z
    .strictObject({
      ...background,
      groups: z.array(group).max(limit),
      header: z.enum(["standard", "compact"]).optional(),
      heading: z.enum(["page", "hero"]).optional(),
      pageType: pageForgeBuilderTypeSchema
        .refine(
          (tag) => tag.source === "custom" || pageKinds.some((kind) => kind === tag.key),
          "Unknown built-in page type",
        )
        .optional(),
      schemaVersion: z.literal(2),
      seo: z
        .strictObject({
          description: z.string().max(300).optional(),
          title: z.string().trim().min(1).max(120).optional(),
        })
        .optional(),
      theme: theme.optional(),
      title: z.string().trim().min(1).max(120),
    })
    .superRefine(checkBackground),
  sections: z
    .array(
      z.union([
        pageForgeSectionDraftSchema,
        z.strictObject({ document: pageForgeSectionSchema, id }),
      ]),
    )
    .max(limit),
});
// Titles are read without joining the section rows. Rendering requires the full reader below.
export const pageForgePageDocumentReaderSchema = z.union([
  pageForgePageSchema,
  draft.shape.document,
]);
export type PageForgePageDraft = z.output<typeof draft>;
type Path = (string | number)[];
function validateDraft(page: PageForgePageDraft, ctx: z.RefinementCtx) {
  const issue = (path: Path, message: string) => ctx.addIssue({ code: "custom", message, path });
  const seen = new Set<string>();
  function unique(key: string, path: Path) {
    if (seen.has(key)) issue([...path, "id"], "Duplicate layout ID");
    seen.add(key);
  }
  const sections = new Map(page.sections.map((s) => [s.id, s.document]));
  if (sections.size !== page.sections.length) issue(["sections"], "Duplicate section ID");
  const contentIds = new Set(sections.keys());
  page.sections.forEach(({ id, document }, index) => {
    if (document.kind !== "composition") return;
    visitPageForgeSectionIds({ document, id }, (key, value, path) => {
      if (key !== "id" || path.length === 1) return;
      if (contentIds.has(value))
        issue(["sections", index, ...path], "Duplicate content ID on page");
      contentIds.add(value);
    });
  });
  const placed = new Set<string>();
  page.document.groups.forEach((g, i) => {
    const path = ["document", "groups", i];
    unique(g.id, path);
    g.slots.forEach((s, j) => {
      const slotPath = [...path, "slots", j];
      unique(s.id, slotPath);
      s.placements.forEach((p, k) => {
        const at = [...slotPath, "placements", k];
        unique(p.id, at);
        if (placed.has(p.sectionId)) issue([...at, "sectionId"], "Section is already placed");
        placed.add(p.sectionId);
        const doc = sections.get(p.sectionId);
        if (!doc) {
          issue([...at, "sectionId"], "Missing page section");
          return;
        }
        const allowed: readonly string[] =
          doc.kind === "composition" ? ["composition"] : pageForgeSectionRegistry[doc.kind];
        if (!allowed.includes(p.presentation.variant))
          issue([...at, "presentation", "variant"], "Variant does not support this section kind");
      });
    });
  });
  if (page.sections.some((s) => !placed.has(s.id))) issue(["sections"], "Unplaced section");
  if (new TextEncoder().encode(JSON.stringify(page)).byteLength > pageLimits.bytes)
    issue(["document"], "Page exceeds byte limit");
}
export const pageForgePageDraftSchema = draft.superRefine(validateDraft);
export type PageForgePageGroup = PageForgePageDraft["document"]["groups"][number];
export type PageForgePageSlot = PageForgePageGroup["slots"][number];
export type PageForgeSectionPlacement = PageForgePageSlot["placements"][number];
// Keep the v1 database writer on its existing schema.
export const pageForgePageReaderSchema = z.union([
  pageForgePageContentSchema,
  pageForgePageDraftSchema,
]);
