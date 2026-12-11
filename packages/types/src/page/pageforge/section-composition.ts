import { z } from "zod";

import {
  pageForgeGalleryImageSchema,
  pageForgeIdSchema,
  pageForgeListItemSchema,
  pageForgeListLimits,
} from "./schema";
import type { PageForgeListSection } from "./types";

export const pageForgeSectionGroupLayouts = ["stack", "row", "grid", "split", "masonry"] as const;

const serviceNode = z.strictObject({
  id: pageForgeIdSchema,
  item: pageForgeListItemSchema,
  kind: z.literal("service"),
});
const groupFields = {
  id: pageForgeIdSchema,
  kind: z.literal("group"),
  layout: z.enum(pageForgeSectionGroupLayouts),
};
const innerGroup = z.strictObject({
  ...groupFields,
  children: z.array(serviceNode).max(pageForgeListLimits.items),
});
const outerGroup = z.strictObject({
  ...groupFields,
  children: z
    .array(z.discriminatedUnion("kind", [serviceNode, innerGroup]))
    .max(pageForgeListLimits.items),
});
const contentNode = z.discriminatedUnion("kind", [serviceNode, outerGroup]);
type ContentNode = z.output<typeof contentNode>;

const sectionCompositionV2 = z.strictObject({
  content: z.array(contentNode).max(pageForgeListLimits.items),
  cover: pageForgeGalleryImageSchema.extend({ enabled: z.boolean() }).optional(),
  header: z
    .strictObject({
      description: z.string().max(3000).optional(),
      title: pageForgeListItemSchema.shape.title.optional(),
    })
    .optional(),
  kind: z.literal("list"),
  schemaVersion: z.literal(2),
});

/**
 * The first composed document inside the existing section record shape.
 * The v1 PageForge storage reader continues to serve drafts and releases until the
 * coordinated reader, SQL validation and publication changes ship.
 */
export const pageForgeSectionCompositionSchema = z
  .strictObject({ document: sectionCompositionV2, id: pageForgeIdSchema })
  .superRefine(({ document, id }, ctx) => {
    const ids = new Set([id]);
    let nodeCount = 0;
    function checkNodes(nodes: ContentNode[], path: (string | number)[]) {
      for (const [index, node] of nodes.entries()) {
        const nodePath = [...path, index];
        nodeCount += 1;
        if (ids.has(node.id)) {
          ctx.addIssue({ code: "custom", message: "Duplicate ID", path: [...nodePath, "id"] });
        }
        ids.add(node.id);
        if (node.kind === "group") checkNodes(node.children, [...nodePath, "children"]);
      }
    }

    checkNodes(document.content, ["document", "content"]);
    if (nodeCount > pageForgeListLimits.items * 2) {
      ctx.addIssue({
        code: "custom",
        message: "Too many section content nodes",
        path: ["document", "content"],
      });
    }
  });

export type PageForgeSectionComposition = z.output<typeof pageForgeSectionCompositionSchema>;

/** Lift the existing Services list once, with caller-allocated IDs for the legacy items. */
export function createPageForgeServicesComposition({
  groupId,
  itemIds,
  section,
}: {
  groupId: string;
  itemIds: readonly string[];
  section: { document: PageForgeListSection; id: string };
}): PageForgeSectionComposition {
  const { body, heading, items } = section.document;
  if (items.length !== itemIds.length) throw new RangeError("Supply one ID per legacy item");

  return pageForgeSectionCompositionSchema.parse({
    document: {
      content: [
        {
          children: items.map((item, index) => ({ id: itemIds[index], item, kind: "service" })),
          id: groupId,
          kind: "group",
          layout: "grid",
        },
      ],
      ...(heading !== undefined || body !== undefined
        ? { header: { description: body, title: heading } }
        : {}),
      kind: "list",
      schemaVersion: 2,
    },
    id: section.id,
  });
}
