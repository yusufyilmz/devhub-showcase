import {
  type PageForgeLayoutAxis,
  type PageForgeLayoutCell,
  type PageForgeSectionDraft,
  type PageForgeSectionLayout,
  type PageForgeSectionNode,
  pageForgeLayoutLimits,
} from "@internal/types/page";

import { type beginDividerDrag, getLayoutCell } from "./layout";

/** Width is a percentage of the page. A full sheet is five row units at any pixel size. */
export type SectionSize = { rows: number; width: number };
export type SectionSizeRules = Readonly<
  Record<PageForgeSectionNode["kind"] | "section", SectionSize>
>;

/** Initial editor policy. Hosts may supply their own rules without changing stored drafts. */
export const defaultSectionSizeRules: SectionSizeRules = {
  card: { rows: 1, width: 20 },
  faq: { rows: 1, width: 20 },
  gallery: { rows: 1.5, width: 20 },
  group: { rows: 0.5, width: 15 },
  links: { rows: 0.5, width: 15 },
  media: { rows: 1, width: 20 },
  section: { rows: 0.5, width: 15 },
  service: { rows: 1.5, width: 25 },
  text: { rows: 0.5, width: 15 },
  video: { rows: 1.5, width: 25 },
  widget: { rows: 1, width: 20 },
};

export function sectionMinimumSize(
  section: PageForgeSectionDraft,
  rules = defaultSectionSizeRules,
): SectionSize {
  const size = { ...rules.section };
  if (section.document.cover?.enabled) {
    size.rows = Math.max(size.rows, rules.media.rows);
    size.width = Math.max(size.width, rules.media.width);
  }
  function visit(node: PageForgeSectionNode) {
    if (node.enabled === false) return;
    const min = rules[node.kind];
    size.rows = Math.max(size.rows, min.rows);
    size.width = Math.max(size.width, min.width);
    if (node.kind === "group") node.children.forEach(visit);
  }
  section.document.content.forEach(visit);
  return size;
}

export function sectionFits(space: SectionSize, minimum: SectionSize) {
  return space.rows + 1e-8 >= minimum.rows && space.width + 1e-8 >= minimum.width;
}

export function layoutSizes(layout: PageForgeSectionLayout) {
  const sizes = new Map<string, SectionSize>();
  function visit(cells: PageForgeLayoutCell[], axis: PageForgeLayoutAxis, parent: SectionSize) {
    const total = cells.reduce((sum, c) => sum + c.weight, 0);
    const dimension = axis === "rows" ? "rows" : "width";
    for (const cell of cells) {
      const size = { ...parent, [dimension]: (parent[dimension] * cell.weight) / total };
      sizes.set(cell.id, size);
      if (cell.split) visit(cell.split.cells, cell.split.axis, size);
    }
  }
  visit(layout.rows, "rows", { rows: 5, width: 100 });
  return sizes;
}

/** Moving preserves placement IDs. An occupied target must also fit in the source slot. */
export function moveLayoutPlacement(
  layout: PageForgeSectionLayout,
  fromId: string,
  toId: string,
  minimums: ReadonlyMap<string, SectionSize>,
): PageForgeSectionLayout | null {
  if (fromId === toId) return null;
  const source = getLayoutCell(layout, fromId);
  const target = getLayoutCell(layout, toId);
  if (!source.placementId || target.split) return null;
  const sizes = layoutSizes(layout);
  function fits(placement: string, cell: string) {
    const minimum = minimums.get(placement);
    const space = sizes.get(cell);
    return minimum && space && sectionFits(space, minimum);
  }
  if (!fits(source.placementId, toId) || (target.placementId && !fits(target.placementId, fromId)))
    return null;
  const next = structuredClone(layout);
  const origin = getLayoutCell(next, fromId);
  if (target.placementId) origin.placementId = target.placementId;
  else Reflect.deleteProperty(origin, "placementId");
  getLayoutCell(next, toId).placementId = source.placementId;
  return next;
}

/** Limit both sides by the most constrained descendant. Allow undersized content to grow. */
export function constrainDividerDrag(
  drag: ReturnType<typeof beginDividerDrag>,
  minimums: ReadonlyMap<string, SectionSize>,
  empty = defaultSectionSizeRules.section,
) {
  const sizes = layoutSizes(drag.layout);
  const dimension = drag.axis === "rows" ? "rows" : "width";
  function fraction(cell: PageForgeLayoutCell): number {
    if (cell.split) return Math.max(...cell.split.cells.map(fraction));
    const minimum = cell.placementId ? minimums.get(cell.placementId) : empty;
    const current = sizes.get(cell.id);
    return minimum && current ? Math.min(1, minimum[dimension] / current[dimension]) : 0;
  }
  const before = getLayoutCell(drag.layout, drag.divider.beforeId);
  const after = getLayoutCell(drag.layout, drag.divider.afterId);
  // Round toward the allowed interval so a saved weight still passes the insertion check.
  const total = Math.round((before.weight + after.weight) * pageForgeLayoutLimits.precision);
  const min = Math.ceil(total * drag.initial * fraction(before) - 1e-7) / total;
  const max = 1 - Math.ceil(total * (1 - drag.initial) * fraction(after) - 1e-7) / total;
  return {
    ...drag,
    max: Math.min(drag.max, max),
    min: Math.max(drag.min, min),
  };
}
