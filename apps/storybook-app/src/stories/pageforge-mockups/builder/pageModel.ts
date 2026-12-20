import {
  applySectionCommands,
  copySection,
  createSection,
  createSectionLayout,
  sectionReferences,
} from "@internal/pageforge/sections";
import {
  type PageForgeBuilderType,
  type PageForgePageGroup,
  type PageForgeSectionDraft,
  pageForgePageDraftSchema,
} from "@internal/types/page";
import type { AppearanceValues } from "@mydevstudio/ui/theme/appearance";

import type { Space } from "./appearance";
import { allocate, editHeading, examples, type Sheet, slots } from "./fixtures";

// Local Storybook study only. The persisted v1 PageForge format cannot express mixed groups.
const headings = {
  Contact: ["Let’s work together.", "hello@mira.example"],
  Heading: ["Selected work, 2024–2026", "Research tools, identities, and editorial experiments."],
  Hero: [
    "Identity, type & digital design.",
    "I build visual identities and digital experiences for cultural and independent brands.",
  ],
  Profile: [
    "Mira Sato",
    "I’m a designer and art director based in Tokyo. My work spans brand systems, typography and websites.",
  ],
  "Rich Text": [
    "A note on process",
    "Field notes on designing public services with the people who use them.",
  ],
  Work: ["Selected work", ""],
} as const;

export const library = [
  "Hero",
  "Profile",
  "Work",
  "Contact",
  "Services",
  "Gallery",
  "FAQ",
  "Mixed",
  "Heading",
  "Rich Text",
] as const;
export type Kind = (typeof library)[number];
export type Item = {
  id: string;
  kind: Kind;
  section: PageForgeSectionDraft;
  // Only split sections need extra placements. The main draft stays editable in the page inspector.
  structure?: Pick<Sheet, "layout" | "hidden" | "sections" | "appearances"> & { primary: string };
  padding?: Space;
  appearance?: AppearanceValues;
  hidden?: boolean;
};
export type Slot = { id: string; items: Item[] };
export type Group = {
  id: string;
  slots: [Slot] | [Slot, Slot];
  width: number;
  pin?: string;
  gap?: Space;
  surface?: PageForgePageGroup["surface"];
};
export type Page = {
  id: string;
  pageType?: PageForgeBuilderType;
  name: string;
  groups: Group[];
  theme: AppearanceValues;
  photos?: Sheet["photos"];
};
export type Template = "blank" | "split" | "portfolio";
const projects = [
  ["Orbit Studio", "Visual identity · 2026"],
  ["Edition No. 7", "Art direction · 2025"],
  ["Atlas", "Digital product · 2025"],
  ["Signal", "Editorial design · 2024"],
] as const;

function sample(kind: Kind) {
  const section = createSample(kind);
  section.document.sectionType = {
    key: kind.toLowerCase().replaceAll(" ", "-"),
    source: "built-in",
    version: 1,
  };
  return section;
}

function createSample(kind: Kind) {
  if (kind === "Services" || kind === "FAQ" || kind === "Gallery" || kind === "Mixed")
    return copySection(examples[kind], allocate);
  const [title, description] = headings[kind];
  const draft = editHeading(createSection(allocate(), kind), title, description);
  if (kind !== "Work" && kind !== "Rich Text") return draft;
  const blocks =
    kind === "Work"
      ? projects
      : ([
          [
            "Watch the workarounds",
            "I start by observing how people use the existing service.\n\nTheir workarounds often tell me where a redesign can help.",
          ],
        ] as const);
  return applySectionCommands(
    draft,
    blocks.map(([heading, body], index) => ({
      index,
      node: { body, heading, id: allocate(), kind: "text" },
      parentId: null,
      type: "insert",
    })),
  );
}

export function makeItem(kind: Kind, source?: Item, photos?: Sheet["photos"]): Item {
  const id = allocate();
  if (!source) return { id, kind, section: sample(kind) };
  function copy(draft: PageForgeSectionDraft) {
    const next = copySection(draft, allocate);
    if (photos) {
      const ids = sectionReferences(next).id;
      sectionReferences(draft).id.forEach((previous, i) => {
        const target = ids[i];
        if (target && photos[previous]) photos[target] = photos[previous];
      });
    }
    return next;
  }
  const structure = source.structure;
  return {
    ...source,
    id,
    kind,
    section: copy(source.section),
    structure: structure && {
      ...structure,
      // Grid keys are local to the section. Content and photo keys are page-wide.
      sections: Object.fromEntries(
        Object.entries(structure.sections).map(([key, draft]) => [key, copy(draft)]),
      ),
    },
  };
}

export function sectionSheet(page: Page, item: Item): Sheet {
  const { structure, appearance, section } = item;
  const primary = structure?.primary ?? item.id;
  const appearances = { ...structure?.appearances };
  if (appearance) appearances[primary] = appearance;
  return {
    appearances: Object.keys(appearances).length ? appearances : undefined,
    hidden: structure?.hidden,
    layout:
      structure?.layout ??
      createSectionLayout([{ id: allocate(), placementId: primary, weight: 5 }]),
    photos: page.photos,
    sections: { ...structure?.sections, [primary]: section },
    theme: page.theme,
  };
}

export function applySectionSheet(page: Page, id: string, sheet: Sheet): Page {
  const { item } = locate(page, id);
  if (!item) return page;
  const initial = item.structure?.primary ?? id;
  const cells = slots(sheet.layout.rows);
  const primary = sheet.sections[initial]
    ? initial
    : cells.find(({ cell }) => cell.placementId)?.cell.placementId;
  if (!primary) return page;
  const { [primary]: section, ...sections } = sheet.sections;
  if (!section) return page;
  const { [primary]: appearance, ...appearances } = sheet.appearances ?? {};
  const structure =
    cells.length > 1 || sheet.hidden?.length
      ? { appearances, hidden: sheet.hidden, layout: sheet.layout, primary, sections }
      : undefined;
  const kind =
    primary === initial
      ? item.kind
      : (library.find(
          (key) =>
            key === section.document.name ||
            (key in examples &&
              examples[key as keyof typeof examples].document.name === section.document.name),
        ) ?? "Mixed");
  const updated = revise(page, id, { appearance, kind, section, structure });
  return { ...updated, photos: sheet.photos };
}

function slot(...items: Item[]): Slot {
  return { id: allocate(), items };
}

export function makeGroup(style: "single" | "split" | "showcase", item?: Item): Group {
  const left = slot(...(item ? [item] : []));
  const group: Group = { id: allocate(), slots: [left], width: 50 };
  if (style === "single") return group;
  if (style === "showcase") left.items.push(makeItem("Profile"));
  return {
    ...group,
    pin: left.id,
    slots: [left, style === "showcase" ? slot(makeItem("Work")) : slot()],
    width: style === "showcase" ? 35 : 50,
  };
}

export function createPage(name: string, template: Template): Page {
  const groups =
    template === "portfolio"
      ? [
          makeGroup("single", makeItem("Hero")),
          makeGroup("showcase"),
          makeGroup("single", makeItem("Contact")),
        ]
      : template === "split"
        ? [makeGroup("split")]
        : [];
  return {
    groups,
    id: allocate(),
    name,
    pageType:
      template === "portfolio" ? { key: "portfolio", source: "built-in", version: 1 } : undefined,
    theme: { brand: "violet", mode: "light" },
  };
}

/** Keep editor-only data in local storage. Never silently flatten a split sheet or drop a photo. */
export function toPageDraft(page: Page) {
  if (Object.keys(page.photos ?? {}).length) throw new Error("Local photos need approved assets");
  const sections: PageForgeSectionDraft[] = [];
  const groups = page.groups.map((group) => ({
    gap: group.gap,
    id: group.id,
    leftPercent: group.slots.length === 2 ? group.width : undefined,
    pinSlotId: group.pin,
    slots: group.slots.map((slot) => ({
      id: slot.id,
      placements: slot.items.map((item) => {
        if (item.structure || (item.appearance && Object.keys(item.appearance).length))
          throw new Error("Local layout or design requires conversion");
        sections.push(item.section);
        return {
          id: item.id,
          presentation: {
            padding: item.padding,
            surface: "plain",
            variant: "composition",
            width: "contained",
          },
          sectionId: item.section.id,
          visible: !item.hidden,
        };
      }),
    })),
    surface: group.surface,
  }));
  return pageForgePageDraftSchema.parse({
    document: {
      groups,
      pageType: page.pageType,
      schemaVersion: 2,
      theme: page.theme,
      title: page.name,
    },
    sections,
  });
}

export function locate(page: Page, id?: string): { group?: Group; slot?: Slot; item?: Item } {
  for (const group of page.groups) {
    if (group.id === id) return { group };
    for (const slot of group.slots) {
      if (slot.id === id) return { group, slot };
      const item = slot.items.find((i) => i.id === id);
      if (item) return { group, item, slot };
    }
  }
  return {};
}

export function changeLayout(group: Group, style: "single" | "split"): Group {
  if (style === "single")
    return {
      ...group,
      pin: undefined,
      slots: [{ ...group.slots[0], items: group.slots.flatMap((s) => s.items) }],
      width: 50,
    };
  return group.slots.length === 1 ? { ...group, slots: [group.slots[0], slot()] } : group;
}

export function updateGroup(page: Page, id: string, changes: Partial<Omit<Group, "id">>): Page {
  return { ...page, groups: page.groups.map((g) => (g.id === id ? { ...g, ...changes } : g)) };
}

export function addGroup(page: Page, group: Group, after?: string) {
  const groups = [...page.groups];
  const index = after ? groups.findIndex((g) => g.id === after) : groups.length - 1;
  if (after && index === -1) return page;
  groups.splice(index + 1, 0, group);
  return { ...page, groups };
}

function replaceSlot(page: Page, group: Group, slot: Slot, items: Item[]) {
  const [first, second] = group.slots;
  const replace = (s: Slot) => (s.id === slot.id ? { ...s, items } : s);
  return updateGroup(page, group.id, {
    slots: second ? [replace(first), replace(second)] : [replace(first)],
  });
}

export function revise(page: Page, id: string, changes: Partial<Omit<Item, "id">> | null) {
  const { group, slot, item } = locate(page, id);
  if (!group || !slot || !item) return page;
  const items = changes
    ? slot.items.map((i) => (i === item ? { ...item, ...changes } : i))
    : slot.items.filter((i) => i !== item);
  return replaceSlot(page, group, slot, items);
}

export function insert(page: Page, item: Item, target?: string, before?: string) {
  if (!target) return addGroup(page, makeGroup("single", item));
  const { group, slot } = locate(page, target);
  if (!group || slot?.id !== target) return page;
  const items = [...slot.items];
  const index = before ? items.findIndex((i) => i.id === before) : items.length;
  if (index === -1) return page;
  items.splice(index, 0, item);
  return replaceSlot(page, group, slot, items);
}

export type Edge = "above" | "below" | "left" | "right";

/** Choosing content commits both the layout change and insertion in one undo step. */
export function insertBeside(page: Page, id: string, edge: Edge, added: Item): Page {
  const { group, slot: column, item } = locate(page, id);
  if (!group || !column || !item || item.hidden) return page;
  if (edge === "left" || edge === "right") {
    if (group.slots.length !== 1) return page;
    const neighbor = slot(added);
    return updateGroup(page, group.id, {
      slots: edge === "left" ? [neighbor, column] : [column, neighbor],
      width: 50,
    });
  }
  if (group.slots.length === 1 && column.items.length === 1) {
    const groups = [...page.groups];
    groups.splice(
      groups.indexOf(group) + (edge === "above" ? 0 : 1),
      0,
      makeGroup("single", added),
    );
    return { ...page, groups };
  }
  const before = edge === "above" ? id : column.items[column.items.indexOf(item) + 1]?.id;
  return insert(page, added, column.id, before);
}

export function move(page: Page, id: string, target: string, before?: string) {
  const { item, slot } = locate(page, id);
  if (!item || !slot || id === before) return page;
  if (slot.id === target && slot.items[slot.items.indexOf(item) + 1]?.id === before) return page;
  // An expired drop target must never strand the item outside the page.
  const without = revise(page, id, null);
  const next = insert(without, item, target, before);
  return next === without ? page : next;
}

export function slotName(page: Page, group: Group, slot: Slot) {
  return `Group ${page.groups.indexOf(group) + 1} · ${group.slots.length === 1 ? "Full width" : group.slots[0] === slot ? "Left" : "Right"}`;
}
