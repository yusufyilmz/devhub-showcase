import {
  applySectionCommands,
  copySection,
  createSection,
  createSectionLayout,
  createSectionPreset,
  deleteLayoutCell,
  layoutSizes,
  sectionFits,
  sectionMinimumSize,
  setLayoutPlacement,
} from "@internal/pageforge/sections";
import type {
  PageForgeLayoutAxis,
  PageForgeLayoutCell,
  PageForgeSectionDraft,
  PageForgeSectionLayout,
} from "@internal/types/page";
import type { AppearanceValues } from "@mydevstudio/ui/theme/appearance";

// Files and crop positions belong to this local playground, outside the saved site schema.
export type Photo = {
  file?: File;
  zoom: number;
  x: number;
  y: number;
};
export type Sheet = {
  photos?: Record<string, Photo>;
  hidden?: string[];
  theme?: AppearanceValues;
  appearances?: Record<string, AppearanceValues>;
  layout: PageForgeSectionLayout;
  sections: Record<string, PageForgeSectionDraft>;
};

export const allocate = () => crypto.randomUUID();

// Saved gallery items reference these bundled assets across page loads.
export const images = [
  { alt: "Seasonal lunch", assetId: "3eb0d0ab-b11d-4c7e-92ec-07c4a0ddee01" },
  { alt: "Olive and ember", assetId: "3eb0d0ab-b11d-4c7e-92ec-07c4a0ddee02" },
  { alt: "The long table", assetId: "3eb0d0ab-b11d-4c7e-92ec-07c4a0ddee03" },
  { alt: "A cup after dinner", assetId: "3eb0d0ab-b11d-4c7e-92ec-07c4a0ddee04" },
] as const;

const galleryImages = images.map((image) => ({ ...image, caption: image.alt }));

export const artwork: Record<string, string> = {
  [images[0].assetId]: "/examples/restaurant-dish.svg",
  [images[1].assetId]: "/artwork/editorial/olive-ember.svg",
  [images[2].assetId]: "/artwork/editorial/posts-table.svg",
  [images[3].assetId]: "/artwork/editorial/gallery-cup.svg",
};

export function editHeading(draft: PageForgeSectionDraft, title: string, description: string) {
  return applySectionCommands(draft, [{ fields: { header: { description, title } }, type: "set" }]);
}

export const examples = {
  Contact: editHeading(
    createSection(allocate(), "Contact"),
    "Come by for dinner",
    "Tuesday to Sunday, 6–11 pm · hello@olive.example",
  ),
  FAQ: createSectionPreset({ kind: "faq" }, allocate),
  Gallery: editHeading(
    createSectionPreset({ images: galleryImages, kind: "gallery" }, allocate),
    "At our table",
    "",
  ),
  Header: editHeading(
    createSection(allocate(), "Header"),
    "Olive Kitchen",
    "A neighbourhood restaurant in Valencia",
  ),
  Mixed: createSectionPreset({ images: galleryImages, kind: "mixed" }, allocate),
  Services: createSectionPreset({ kind: "services" }, allocate),
};

export const options = Object.entries(examples).map(([label, section]) => ({
  label,
  minimum: sectionMinimumSize(section),
  section,
}));

function detach(sheet: Sheet, ids: readonly string[]) {
  const sections = { ...sheet.sections };
  const appearances = { ...sheet.appearances };
  for (const id of ids) {
    delete sections[id];
    delete appearances[id];
  }
  return { appearances: Object.keys(appearances).length ? appearances : undefined, sections };
}

export function place(
  sheet: Sheet,
  cell: PageForgeLayoutCell,
  example?: PageForgeSectionDraft,
): Sheet {
  const space = layoutSizes(sheet.layout).get(cell.id);
  if (!space || (example && !sectionFits(space, sectionMinimumSize(example))))
    throw new RangeError("The selected cell does not have enough room");
  const { sections, appearances } = detach(sheet, cell.placementId ? [cell.placementId] : []);
  const placement = example ? allocate() : null;
  if (example && placement) sections[placement] = copySection(example, allocate);
  return {
    ...sheet,
    appearances,
    layout: setLayoutPlacement(sheet.layout, cell.id, placement),
    sections,
  };
}

export function initialSheet(blank: boolean): Sheet {
  if (blank) return { layout: createSectionLayout([{ id: allocate(), weight: 5 }]), sections: {} };
  const sections: Sheet["sections"] = {};
  function slot(example: PageForgeSectionDraft, weight: number) {
    const placementId = allocate();
    sections[placementId] = copySection(example, allocate);
    return { id: allocate(), placementId, weight };
  }
  return {
    layout: createSectionLayout([
      slot(examples.Header, 1),
      {
        id: allocate(),
        split: {
          axis: "columns",
          cells: [slot(examples.Services, 0.6), slot(examples.Gallery, 0.4)],
        },
        weight: 3,
      },
      slot(examples.Contact, 1),
    ]),
    sections,
  };
}

export type Slot = {
  siblings: PageForgeLayoutCell[];
  ancestors: string[];
  cell: PageForgeLayoutCell;
  axis: PageForgeLayoutAxis;
  depth: number;
  path: string;
};
export function outline(
  cells: PageForgeLayoutCell[],
  axis: PageForgeLayoutAxis = "rows",
  depth = 0,
  parent = "",
  ancestors: string[] = [],
): Slot[] {
  return cells.flatMap((cell, i) => {
    const path = parent + (axis === "rows" ? "Row " : "Column ") + (i + 1);
    const entry = { ancestors, axis, cell, depth, path, siblings: cells };
    if (!cell.split) return [entry];
    return [
      entry,
      ...outline(cell.split.cells, cell.split.axis, depth + 1, `${path} / `, [
        ...ancestors,
        cell.id,
      ]),
    ];
  });
}

export function slots(cells: PageForgeLayoutCell[]) {
  return outline(cells).filter(({ cell }) => !cell.split);
}

export function removeCell(sheet: Sheet, id: string): Sheet {
  const { layout, detachedPlacementIds } = deleteLayoutCell(sheet.layout, id);
  const remaining = detach(sheet, detachedPlacementIds);
  const current = new Set(outline(layout.rows).map(({ cell }) => cell.id));
  return {
    ...sheet,
    ...remaining,
    hidden: sheet.hidden?.filter((key) => current.has(key)),
    layout,
  };
}

export function isHidden(sheet: Sheet, slot: Slot) {
  return [slot.cell.id, ...slot.ancestors].some((id) => sheet.hidden?.includes(id));
}

export function toggleVisibility(sheet: Sheet, id: string): Sheet {
  const hidden = sheet.hidden ?? [];
  return {
    ...sheet,
    hidden: hidden.includes(id) ? hidden.filter((key) => key !== id) : [...hidden, id],
  };
}

// Collapse hidden tracks in visitor preview only. Editing keeps the original divider pairs.
export function visibleCells(
  cells: PageForgeLayoutCell[],
  hidden: string[],
): PageForgeLayoutCell[] {
  return cells.flatMap((cell) => {
    if (hidden.includes(cell.id)) return [];
    if (!cell.split) return [cell];
    const children = visibleCells(cell.split.cells, hidden);
    return children.length ? [{ ...cell, split: { ...cell.split, cells: children } }] : [];
  });
}
