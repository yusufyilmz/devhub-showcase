import { z } from "zod";

import {
  pageForgeIdSchema as id,
  layoutSupportsRegion,
  type PageForgePage,
  type PageForgeSectionDraft,
  pageForgePageSchema,
  pageForgeSectionDraftSchema,
  pageLimits,
  pageRegionIds,
} from "@internal/types/page";

import { checkSectionReferences, type SectionResources, sectionReferences } from "./identity";
import { childrenOf } from "./tree";

export const pageTargetSchema = z.strictObject({
  pageId: id,
  revision: z.number().int().positive(),
  siteId: id,
});
type Host = z.output<typeof pageTargetSchema> & {
  page: PageForgePage;
  /** IDs of descendants in any other in-memory compositions on this page. */
  reservedIds?: readonly string[];
} & Partial<SectionResources>;

export function contentPosition(
  section: PageForgeSectionDraft,
  parentId: string | null,
  afterId?: string,
) {
  const children = childrenOf(section, parentId);
  const index =
    afterId === undefined ? children.length : children.findIndex((node) => node.id === afterId) + 1;
  if (afterId !== undefined && !index) throw new RangeError("Missing sibling in destination");
  return { index, parentId };
}
const insertion = z.strictObject({
  input: z.strictObject({
    afterPlacementId: id.optional(),
    placementId: id,
    region: z.enum(pageRegionIds),
    section: pageForgeSectionDraftSchema,
  }),
  target: pageTargetSchema,
});
export type SectionInsertion = z.output<typeof insertion>;

function scope({ pageId, siteId, revision }: Host) {
  return pageTargetSchema.parse({ pageId, revision, siteId });
}

/** All confirmed starts (blank, template and reviewed AI) share the same position rules. */
export function prepareInsertion(host: Host, input: SectionInsertion["input"]): SectionInsertion {
  const proposal = insertion.parse({ input, target: scope(host) });
  confirmInsertion(host, proposal);
  return proposal;
}

/** Return a page edit intent. The host owns the page transaction and final persistence. */
export function confirmInsertion(host: Host, proposal: SectionInsertion) {
  const current = scope(host);
  const { target, input } = insertion.parse(proposal);
  if (
    current.siteId !== target.siteId ||
    current.pageId !== target.pageId ||
    current.revision !== target.revision
  )
    throw new RangeError("Stale insertion target");
  const { placements, layout } = pageForgePageSchema.parse(host.page);
  const { region, afterPlacementId, placementId, section } = input;
  checkSectionReferences(section, host);
  if (placements.length >= pageLimits.placementsPerPage || !layoutSupportsRegion(layout, region))
    throw new RangeError("Unavailable page slot");
  const taken = new Set([
    ...(host.reservedIds ?? []).map((value) => id.parse(value)),
    ...placements.flatMap((p) => [p.id, p.sectionId]),
  ]);
  if (
    taken.has(placementId) ||
    sectionReferences(section).id.some((value) => value === placementId || taken.has(value))
  )
    throw new RangeError("Insertion requires fresh IDs");
  const anchor = placements.findLastIndex(
    (p) => p.region === region && (!afterPlacementId || p.id === afterPlacementId),
  );
  if (afterPlacementId && anchor < 0)
    throw new RangeError("Selected placement is no longer available");
  return { index: anchor < 0 ? placements.length : anchor + 1, placementId, region, section };
}
