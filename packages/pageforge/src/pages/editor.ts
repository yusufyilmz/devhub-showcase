import type {
  PageForgeAsset,
  PageForgeDraft,
  PageForgePageDraft,
  PageForgeSectionDraft,
  PageForgeSectionNode,
  PageForgeSectionTheme,
} from "@shared/types/page";

import {
  availableSides,
  insertBlock,
  locate,
  removeBlock,
  type Side,
} from "../sections/block-layout";
import { createSection } from "../sections/documents";
import { createHistory, recordChange, redo, undo } from "../sections/history";
import { createSectionPreset } from "../sections/presets";
import { themeInheritance } from "./theme-inheritance";

type Page = PageForgePageDraft;
type Section = Page["sections"][number];
type Target = { row: number; side: Side } | { row: number; side: "inside"; slot: number };
const id = () => crypto.randomUUID();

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
  return page.document.groups
    .flatMap((row) => row.slots)
    .flatMap((slot) => slot.placements)
    .find((item) => item.sectionId === sectionId);
}

export function updateSection(page: Page, section: Section, theme?: PageForgeSectionTheme) {
  page.sections[page.sections.findIndex((item) => item.id === section.id)] = section;
  const placement = placementFor(page, section.id);
  if (placement && section.document.kind !== "composition") placement.presentation.theme = theme;
}

export function createStarterSection(
  assets: PageForgeAsset[],
  kind: "text" | "services" | "faq" | "gallery",
) {
  const section =
    kind === "text"
      ? createSection(id(), "Text")
      : kind === "gallery"
        ? createSectionPreset(
            { images: assets.slice(0, 4).map((a) => ({ alt: a.label, assetId: a.id })), kind },
            id,
          )
        : createSectionPreset({ kind }, id);
  if (kind === "text") section.document.header = { title: "New section" };
  return section;
}

export function insertPageSection(d: Page, section: PageForgeSectionDraft, position?: Target) {
  d.sections.push(section);
  const slot = {
    id: id(),
    placements: [
      {
        id: id(),
        presentation: {
          surface: "plain",
          variant: "composition",
          width: "contained",
        } as const,
        sectionId: section.id,
        visible: true,
      },
    ],
  };
  const rows = d.document.groups;
  if (position?.side === "inside") {
    rows[position.row]?.slots[position.slot]?.placements.push(...slot.placements);
  } else if (position && (position.side === "left" || position.side === "right")) {
    rows[position.row]?.slots.splice(position.side === "left" ? 0 : 1, 0, slot);
  } else
    rows.splice(position ? position.row + Number(position.side === "below") : rows.length, 0, {
      id: id(),
      slots: [slot],
    });
}

/** Default draft operations for a Page Builder host. No navigation or persistence. */
export const pageEditor = {
  blocks: {
    insertBlock,
    locate,
    removeBlock,
    sides(nodes: PageForgeSectionNode[], id: string) {
      const found = locate(nodes, id);
      return found ? availableSides(found) : [];
    },
  },
  createHistory,
  createStarterSection,
  groupOriginal,
  insertPageSection,
  placementFor,
  recordChange,
  redo,
  removeSection,
  themeInheritance,
  undo,
  updateSection,
};
