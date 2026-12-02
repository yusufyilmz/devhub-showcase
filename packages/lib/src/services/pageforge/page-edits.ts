import { z } from "zod";

import { pageLimits, pageRegionIds } from "@shared/config";

import {
  movePageForgeLayout,
  type PageForgePage,
  type PageForgePageContent,
  pageForgeIdSchema,
  pageForgeLayoutMoves,
  pageForgeLayouts,
  pageForgePageContentSchema,
  pageForgePlacementSchema,
  pageForgeSectionSchema,
} from "../../schemas/page/pageforge";

const placementId = pageForgeIdSchema;
const index = z.number().int().min(0).max(pageLimits.placementsPerPage);
const region = z.enum(pageRegionIds);
const presentation = pageForgePlacementSchema.shape.presentation;
const newIds = z.strictObject({ placementId, sectionId: pageForgeIdSchema });
const pageEditSchema = z.discriminatedUnion("type", [
  z.strictObject({
    ids: newIds.optional(),
    index,
    presentation,
    region,
    section: pageForgeSectionSchema,
    type: z.literal("add"),
  }),
  z.strictObject({
    placementId,
    presentation: presentation.optional(),
    section: pageForgeSectionSchema,
    type: z.literal("edit"),
    visible: z.boolean().optional(),
  }),
  z.strictObject({ index, placementId, region, type: z.literal("move") }),
  z.strictObject({ ids: newIds.optional(), index, placementId, type: z.literal("duplicate") }),
  z.strictObject({ placementId, type: z.literal("remove") }),
  z.strictObject({
    layout: z.enum(pageForgeLayouts),
    relocateAside: z.boolean(),
    type: z.literal("layout"),
  }),
]);

export const pageForgeEditRequestSchema = z.strictObject({
  expectedRevision: z.number().int().min(1).max(2_147_483_646),
  operations: z.array(pageEditSchema).min(1).max(pageLimits.placementsPerPage),
  requestId: pageForgeIdSchema,
});

export type PageForgeEditRequest = z.output<typeof pageForgeEditRequestSchema>;

export class PageForgeEditError extends Error {}

export function applyPageForgeEdits(
  snapshot: PageForgePageContent,
  operations: PageForgeEditRequest["operations"],
): PageForgePageContent {
  let document = { ...snapshot.document, placements: [...snapshot.document.placements] };
  const sections = new Map(snapshot.sections.map(({ id, document }) => [id, document]));

  for (const edit of operations) {
    if (edit.type === "layout") {
      if (!edit.relocateAside && pageForgeLayoutMoves(document, edit.layout).length) {
        throw new PageForgeEditError("Confirm moving Aside sections into Main");
      }
      document = movePageForgeLayout(document, edit.layout);
    } else {
      editSections(document.placements, sections, edit);
    }
  }

  return pageForgePageContentSchema.parse({
    document,
    sections: Array.from(sections, ([id, document]) => ({ document, id })),
  });
}

type SectionEdit = Exclude<PageForgeEditRequest["operations"][number], { type: "layout" }>;

function editSections(
  placements: PageForgePage["placements"],
  sections: Map<string, PageForgePageContent["sections"][number]["document"]>,
  edit: SectionEdit,
) {
  if (edit.type === "add") {
    const { placementId: id, sectionId } = allocateIds(placements, sections, edit.ids);
    sections.set(sectionId, edit.section);
    insertAt(placements, edit.index, {
      id,
      presentation: edit.presentation,
      region: edit.region,
      sectionId,
      visible: true,
    });
    return;
  }

  const currentIndex = placements.findIndex(({ id }) => id === edit.placementId);
  const placement = placements[currentIndex];
  const section = placement && sections.get(placement.sectionId);
  if (!placement || !section)
    throw new PageForgeEditError("Placement does not belong to this page");

  switch (edit.type) {
    case "edit":
      sections.set(placement.sectionId, edit.section);
      placements[currentIndex] = {
        ...placement,
        presentation: edit.presentation ?? placement.presentation,
        visible: edit.visible ?? placement.visible,
      };
      break;
    case "move":
      placements.splice(currentIndex, 1);
      insertAt(placements, edit.index, { ...placement, region: edit.region });
      break;
    case "duplicate": {
      const { placementId: id, sectionId } = allocateIds(placements, sections, edit.ids);
      sections.set(sectionId, section);
      insertAt(placements, edit.index, { ...placement, id, sectionId });
      break;
    }
    case "remove":
      placements.splice(currentIndex, 1);
      sections.delete(placement.sectionId);
      break;
  }
}

function insertAt(
  placements: PageForgePage["placements"],
  position: number,
  placement: PageForgePage["placements"][number],
) {
  if (position < 0 || position > placements.length)
    throw new PageForgeEditError("Invalid placement position");
  placements.splice(position, 0, placement);
}

function allocateIds(
  placements: PageForgePage["placements"],
  sections: ReadonlyMap<string, unknown>,
  ids: { placementId: string; sectionId: string } = {
    placementId: crypto.randomUUID(),
    sectionId: crypto.randomUUID(),
  },
) {
  if (sections.has(ids.sectionId) || placements.some(({ id }) => id === ids.placementId)) {
    throw new PageForgeEditError("New sections require unused placement and section IDs");
  }
  return ids;
}
