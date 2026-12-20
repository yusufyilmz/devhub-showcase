import type {
  PageForgeAsset,
  PageForgeDraft,
  PageForgePageDraft,
  PageForgeSectionDraft,
  PageForgeSectionNode,
  PageForgeSectionTheme,
} from "@internal/types/page";
import { pageForgeSectionNodeSchema } from "@internal/types/page";

import { availableSides, insertBlock, locate, removeBlock } from "../sections/block-layout";
import { createSection } from "../sections/documents";
import { createHistory, recordChange, redo, undo } from "../sections/history";
import { copySection } from "../sections/identity";
import { createSectionPreset } from "../sections/presets";
import { transferDesign } from "../transfer/design";
import {
  applyGroupEdits,
  type InsertTarget,
  previewCollapse,
  sectionLocation,
} from "./group-edits";
import { themeInheritance } from "./theme-inheritance";

type Page = PageForgePageDraft;
type Section = Page["sections"][number];
const id = () => crypto.randomUUID();

export function sectionName(section: Section) {
  const d = section.document;
  if (d.kind === "cta") return d.heading || d.label;
  return d.kind === "composition" ? d.header?.title || d.name || "Section" : d.heading || d.kind;
}

export function groupOriginal({ document, sections }: PageForgeDraft): Page {
  const groups: Page["document"]["groups"] = [];
  const split = document.layout === "split-scroll";
  const middle: Page["document"]["groups"][number] = {
    id: id(),
    slots: [
      { id: id(), placements: [] },
      { id: id(), placements: [] },
    ],
  };
  for (const region of ["header", "hero", "main", "aside", "footer"]) {
    for (const { region: position, ...placement } of document.placements) {
      if (region !== position) continue;
      if (split && (region === "aside" || region === "main")) {
        if (!groups.includes(middle)) groups.push(middle);
        middle.slots[region === "aside" ? 1 : 0]?.placements.push(placement);
      } else groups.push({ id: id(), slots: [{ id: id(), placements: [placement] }] });
    }
  }
  return {
    document: { groups, schemaVersion: 2, seo: document.seo, title: document.title },
    sections,
  };
}

export function removeSection(page: Page, key: string) {
  if (!placementFor(page, key)) throw new RangeError("The section is no longer on this page");
  page.sections = page.sections.filter((s) => s.id !== key);
  for (const row of page.document.groups) {
    const slot = row.slots.find((col) => col.placements.some((p) => p.sectionId === key));
    if (!slot) continue;
    slot.placements = slot.placements.filter((p) => p.sectionId !== key);
    if (!slot.placements.length) {
      row.slots = row.slots.filter((col) => col !== slot);
      row.leftPercent = undefined;
      row.pinSlotId = undefined;
    }
  }
  page.document.groups = page.document.groups.filter((g) => g.slots.length);
}

export function placementFor(page: Page, sectionId: string) {
  return sectionLocation(page, sectionId)?.placement;
}

export function updateSection(page: Page, section: Section, theme?: PageForgeSectionTheme) {
  const index = page.sections.findIndex((item) => item.id === section.id);
  if (index < 0) throw new RangeError("The section is no longer on this page");
  page.sections[index] = section;
  const placement = placementFor(page, section.id);
  if (placement && section.document.kind !== "composition") placement.presentation.theme = theme;
}

export function createStarterSection(
  assets: PageForgeAsset[],
  kind: "blank" | "text" | "services" | "faq" | "gallery",
) {
  if (kind === "blank") return createSection(id());
  const section =
    kind === "text"
      ? createSection(id(), "Text")
      : kind === "gallery"
        ? createSectionPreset(
            {
              images: assets
                .filter((asset) => asset.status !== "revoked")
                .slice(0, 4)
                .map((a) => ({ alt: a.label, assetId: a.id })),
              kind,
            },
            id,
          )
        : createSectionPreset({ kind }, id);
  if (kind === "text") section.document.header = { title: "New section" };
  return section;
}

/** A page slot accepts a section placement, never a bare block or a nested section. */
export function sectionFromBlock(input: unknown, theme?: PageForgeSectionTheme) {
  const block = pageForgeSectionNodeSchema.parse(input);
  if (block.kind === "group") throw new RangeError("Choose one block");
  const section = createSection(id());
  section.document.content = [block];
  if (theme) section.document.theme = theme;
  return copySection(section, id);
}

export function insertPageSection(
  page: Page,
  section: PageForgeSectionDraft,
  target?: InsertTarget,
) {
  Object.assign(page, applyGroupEdits(page, [{ section, target, type: "insertSection" }]));
}

/** Default draft operations for a Page Builder host. No navigation or persistence. */
export const pageEditor = {
  applyGroupEdits,
  blocks: {
    insertBlock,
    locate,
    removeBlock,
    sides(nodes: PageForgeSectionNode[], id: string) {
      const found = locate(nodes, id);
      return found ? availableSides(found) : [];
    },
  },
  copyTemplatePage(page: Page, links: Map<string, string>) {
    return transferDesign(page, links, id, true, "same-site");
  },
  createHistory,
  createStarterSection,
  groupOriginal,
  insertPageSection,
  placementFor,
  previewCollapse,
  recordChange,
  redo,
  removeSection,
  themeInheritance,
  undo,
  updateSection,
};
