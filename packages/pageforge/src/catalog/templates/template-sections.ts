import {
  type PageForgePageDraft as Page,
  type PageForgePageSlot,
  type PageForgeSection,
  pageForgePageDraftSchema,
  pageLimits,
} from "@internal/types/page";

import { sectionName } from "../../document/pages/editor";
import type { InsertTarget } from "../../document/pages/group-edits";
import { createSection } from "../../document/sections/documents";
import type { Starter } from "./starter-kit";

type Request = {
  starter: Starter;
  selected: readonly string[];
  destination: ReturnType<typeof captureDestination>;
};

export function templateSections(starter: Starter) {
  return starter.pages.flatMap((page) => {
    const sections = new Map(page.sections.map((s) => [s.id, s]));
    return page.document.placements.flatMap((placement) => {
      const section = sections.get(placement.sectionId);
      if (
        !section ||
        !placement.visible ||
        placement.region === "header" ||
        placement.region === "footer"
      )
        return [];
      return [{ pageId: page.id, placement, section, title: page.document.title }];
    });
  });
}

// Preserve IDs as well as positions. A moved row or column needs a fresh review.
export function captureDestination(page: Page, target?: InsertTarget) {
  const groups = page.document.groups;
  const index = target ? groups.findIndex((g) => g.id === target.rowId) : groups.length;
  const row = groups[index];
  const slots = row?.slots.map((slot) => [slot.id, ...slot.placements.map((p) => p.id)]);
  const valid =
    !target ||
    (!!row &&
      (target.side === "inside"
        ? row.slots.some((s) => s.id === target.slotId)
        : target.side === "above" || target.side === "below" || row.slots.length === 1));
  return { stamp: JSON.stringify([index, slots, groups.at(-1)?.id]), target, valid };
}

function unavailable(doc: PageForgeSection, assets: readonly string[]) {
  if (doc.kind === "hero" && doc.image) return !assets.includes(doc.image.assetId);
  return doc.kind === "gallery" && doc.images.some((image) => !assets.includes(image.assetId));
}

export function reviewTemplateSections(page: Page, request: Request, assets: readonly string[]) {
  const { starter, selected, destination } = request;
  const entries = templateSections(starter).filter((e) => selected.includes(e.section.id));
  const sources = new Map<string, string>();
  const media: string[] = [];
  const links: string[] = [];
  for (const { pageId, section } of entries) {
    if (!sources.has(pageId) && section.document.kind !== "cta") sources.set(pageId, section.id);
    if (unavailable(section.document, assets)) media.push(sectionName(section));
  }
  for (const {
    section: { document },
  } of entries) {
    if (
      document.kind === "cta" &&
      document.destination.type === "page" &&
      !sources.has(document.destination.pageId)
    )
      links.push(document.label);
  }
  const current = captureDestination(page, destination.target);
  const stale = !current.valid || current.stamp !== destination.stamp;
  const full = page.sections.length + entries.length > pageLimits.placementsPerPage;
  const valid =
    !stale &&
    !full &&
    !links.length &&
    !media.length &&
    entries.length > 0 &&
    entries.length === selected.length &&
    new Set(selected).size === selected.length;
  return { entries, full, links, media, sources, stale, valid };
}

function destinationSlot(page: Page, target?: InsertTarget): PageForgePageSlot {
  const rows = page.document.groups;
  const index = target ? rows.findIndex((g) => g.id === target.rowId) : rows.length;
  const row = rows[index];
  if (target?.side === "inside") {
    const slot = row?.slots.find((s) => s.id === target.slotId);
    if (!slot) throw new RangeError("Missing destination column");
    return slot;
  }
  const slot = { id: crypto.randomUUID(), placements: [] };
  if (row && (target?.side === "left" || target?.side === "right")) {
    row.slots.splice(Number(target.side === "right"), 0, slot);
  } else {
    rows.splice(index + Number(target?.side === "below"), 0, {
      id: crypto.randomUUID(),
      slots: [slot],
    });
  }
  return slot;
}

/** One validated snapshot for a single history entry. Source page links become local section links. */
export function insertTemplateSections(page: Page, request: Request, assets: readonly string[]) {
  const { entries, sources, valid } = reviewTemplateSections(page, request, assets);
  if (!valid) throw new RangeError("Review the selection and destination");
  const next = structuredClone(page);
  const slot = destinationSlot(next, request.destination.target);
  const ids = new Map(entries.map(({ section }) => [section.id, crypto.randomUUID()]));
  for (const { section, placement } of entries) {
    const id = ids.get(section.id);
    if (!id) throw new RangeError("Missing selected section");
    const { document } = section;
    const presentation: PageForgePageSlot["placements"][number]["presentation"] = {
      ...placement.presentation,
    };
    if (document.kind === "cta" && document.destination.type === "page") {
      const source = sources.get(document.destination.pageId);
      const linked = source && ids.get(source);
      if (!linked) throw new RangeError("Missing destination section");
      const action = createSection(id, document.label);
      action.document.header = {
        actions: [
          {
            destination: { anchor: `section-${linked}`, type: "anchor" },
            id: crypto.randomUUID(),
            kind: "button",
            label: document.label,
            style: presentation.variant === "link" ? "link" : "default",
          },
        ],
        title: document.heading,
      };
      presentation.variant = "composition";
      next.sections.push(action);
    } else {
      next.sections.push({ document: structuredClone(document), id });
    }
    slot.placements.push({ id: crypto.randomUUID(), presentation, sectionId: id, visible: true });
  }
  return pageForgePageDraftSchema.parse(next);
}
