import { z } from "zod";

import {
  pageForgeSectionBlocks as blocks,
  pageForgeSectionFieldsSchema as fields,
  pageForgeIdSchema as id,
  pageForgeSectionItemSchema as item,
  pageForgeSectionLimits as limits,
  pageForgeSectionNodeSchema as node,
  pageForgeSectionBackgroundSchema,
  pageForgeSectionCardSchema,
  pageForgeSectionThemeSchema,
  pageForgeGroupSettingsSchema as settings,
} from "@internal/types/page";

const index = z.number().int().min(0).max(limits.children);
const position = { index, parentId: id.nullable() };
const changes = z.discriminatedUnion("kind", [
  blocks.service
    .omit({ id: true })
    .extend({ item: blocks.service.shape.item.partial() })
    .partial()
    .required({ kind: true }),
  blocks.text.omit({ id: true }).partial().required({ kind: true }),
  blocks.card.omit({ id: true }).partial().required({ kind: true }),
  blocks.media.omit({ id: true }).partial().required({ kind: true }),
  blocks.video.omit({ id: true }).partial().required({ kind: true }),
  blocks.gallery.omit({ id: true }).partial().required({ kind: true }),
  blocks.faq.omit({ id: true }).partial().required({ kind: true }),
  blocks.links.omit({ id: true }).partial().required({ kind: true }),
  blocks.widget.omit({ id: true }).partial().required({ kind: true }),
  z.strictObject({ enabled: z.boolean(), kind: z.literal("group") }),
]);

const itemIndex = z.number().int().min(0).max(limits.images);
const copyIds = z
  .array(id)
  .min(1)
  .max(limits.nodes * (1 + limits.images));
export const sectionCommandSchema = z.discriminatedUnion("type", [
  z.strictObject({
    index: itemIndex,
    item,
    ownerId: z.union([id, z.enum(["header", "footer"])]),
    slot: z.enum(["actions", "links", "images", "items"]),
    type: z.literal("insert-item"),
  }),
  z.strictObject({ id, item, type: z.literal("replace-item") }),
  z.strictObject({ id, index: itemIndex, type: z.literal("move-item") }),
  z.strictObject({ id, type: z.literal("remove-item") }),
  z.strictObject({ id, ids: copyIds, type: z.literal("duplicate-item") }),
  z.strictObject({ type: z.literal("insert"), ...position, node }),
  z.strictObject({ changes, id, type: z.literal("update") }),
  z.strictObject({
    field: z.enum([
      "gap",
      "smallScreens",
      "alignment",
      "enabled",
      "card",
      "collection",
      "countdown",
      "current",
      "details",
      "item",
      "media",
      "body",
      "description",
      "heading",
      "poster",
    ]),
    id,
    key: z
      .union([
        pageForgeSectionCardSchema.keyof(),
        blocks.service.shape.item.omit({ title: true }).keyof(),
      ])
      .optional(),
    type: z.literal("reset-node"),
  }),
  z.strictObject({ id, type: z.literal("move"), ...position }),
  z.strictObject({ id, type: z.literal("remove") }),
  z.strictObject({ id, ids: copyIds, type: z.literal("duplicate") }),
  z.strictObject({
    id,
    ids: z.array(id).min(1).max(limits.children),
    settings,
    type: z.literal("group"),
  }),
  z.strictObject({ id, type: z.literal("ungroup") }),
  z.strictObject({ id, settings, type: z.literal("layout") }),
  z.strictObject({
    enabled: z.boolean(),
    slot: z.enum(["header", "footer", "cover"]),
    type: z.literal("visibility"),
  }),
  z.strictObject({ fields, type: z.literal("set") }),
  z.strictObject({
    field: fields.keyof(),
    key: z
      .union([pageForgeSectionThemeSchema.keyof(), pageForgeSectionBackgroundSchema.keyof()])
      .optional(),
    type: z.literal("reset"),
  }),
]);
export type SectionCommand = z.output<typeof sectionCommandSchema>;
function hasUndefined(value: unknown): boolean {
  if (value === undefined) return true;
  return value !== null && typeof value === "object" && Object.values(value).some(hasUndefined);
}
export const sectionCommandBatchSchema = z
  .array(sectionCommandSchema)
  .min(1)
  .max(limits.nodes)
  .refine(
    (commands) => !hasUndefined(commands),
    "Omit unchanged fields or issue an explicit reset",
  );
