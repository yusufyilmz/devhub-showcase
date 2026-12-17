import { z } from "zod";

import { pageLimits } from "../document/types";
import { pageForgeTransferResourcesSchema } from "./collections";
import { pageForgePageDraftSchema } from "./page-draft";
import { pageForgeIdSchema, pageForgeSiteSchema } from "./schema";
import { type PageForgeSectionNode, pageForgeSectionDraftSchema } from "./section-draft";
import { pageForgeSectionThemeSchema } from "./section-presentation";

export type PageForgeBlock = Exclude<PageForgeSectionNode, { kind: "group" }>;
export type PageForgeContentGroup = Extract<PageForgeSectionNode, { kind: "group" }>;
const name = z.string().trim().min(1).max(120);
const schemaVersion = z.literal(1);
const page = pageForgePageDraftSchema;
const section = pageForgeSectionDraftSchema;
const group = section.refine(
  ({ document }) => document.content.length === 1 && document.content[0]?.kind === "group",
  "Group templates require a single root group",
);

/** Storage envelope version is independent of page and section document versions. */
export const pageForgeBuilderRecordSchema = z
  .discriminatedUnion("kind", [
    z.strictObject({ kind: z.literal("site"), schemaVersion, theme: pageForgeSectionThemeSchema }),
    z.strictObject({ kind: z.literal("page"), page, schemaVersion }),
    z.strictObject({ kind: z.literal("page-template"), name, page, schemaVersion }),
    z.strictObject({ kind: z.literal("section-template"), name, schemaVersion, section }),
    z.strictObject({ kind: z.literal("group-template"), name, schemaVersion, section: group }),
  ])
  .refine(
    (record) => new TextEncoder().encode(JSON.stringify(record)).length <= pageLimits.bytes,
    "Builder record exceeds byte limit",
  );

export type PageForgeBuilderRecord = z.output<typeof pageForgeBuilderRecordSchema>;
export type PageForgeTemplateRecord = Extract<PageForgeBuilderRecord, { name: string }>;
export const pageForgeBuilderKeySchema = z.strictObject({
  kind: z.enum(pageForgeBuilderRecordSchema.options.map((o) => o.shape.kind.value)),
  recordId: pageForgeIdSchema,
  siteId: pageForgeIdSchema,
});
export type PageForgeBuilderKey = z.output<typeof pageForgeBuilderKeySchema>;
const revision = z.number().int().positive();
export const pageForgeBuilderWriteSchema = z
  .strictObject({
    basePageRevision: revision.nullable(),
    expectedRevision: z.number().int().nonnegative(),
    record: pageForgeBuilderRecordSchema,
    recordId: pageForgeIdSchema,
    siteId: pageForgeIdSchema,
  })
  .refine(
    (value) =>
      (value.record.kind === "page") === (value.basePageRevision !== null) &&
      (value.record.kind !== "site" || value.siteId === value.recordId),
    "Only page drafts need a base revision. Site settings use the site ID.",
  );
export type PageForgeBuilderWrite = z.input<typeof pageForgeBuilderWriteSchema>;
export const pageForgeBuilderSnapshotSchema = z.strictObject({
  basePageRevision: revision.nullable(),
  record: pageForgeBuilderRecordSchema,
  revision,
});

// A grouped design has a v1 page shell for the site index and original editor.
export const pageForgeDesignDraftSchema = pageForgeSiteSchema.safeExtend({
  builderTheme: pageForgeSectionThemeSchema.optional(),
  pages: z
    .array(
      pageForgeSiteSchema.shape.pages.element.extend({
        design: pageForgePageDraftSchema.optional(),
      }),
    )
    .max(50),
});
export const pageForgeTransferDraftSchema = pageForgeDesignDraftSchema.safeExtend({
  resources: pageForgeTransferResourcesSchema.optional(),
});
export type PageForgeTransferDraft = z.output<typeof pageForgeTransferDraftSchema>;
