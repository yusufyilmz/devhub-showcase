import {
  applySectionCommands,
  copySection,
  createSection,
  layoutSizes,
  type SectionSize,
  sectionFits,
  sectionMinimumSize,
} from "@internal/pageforge/sections";
import {
  type PageForgeLayoutCell,
  type PageForgeSectionDraft,
  type PageForgeSectionNode,
  pageForgeSectionDraftSchema,
} from "@internal/types/page";

import { allocate, examples, images, options, place, type Sheet } from "./fixtures";

export type Insert = {
  kind: "Blocks" | "Layouts" | "Sections";
  label: string;
  section: PageForgeSectionDraft;
  minimum: SectionSize;
};

function sample(kind: Insert["kind"], label: string, node: PageForgeSectionNode): Insert {
  const section = applySectionCommands(createSection(allocate(), label), [
    { index: 0, node, parentId: null, type: "insert" },
  ]);
  return { kind, label, minimum: sectionMinimumSize(section), section };
}

const card = (title: string, body: string) => ({
  body,
  id: allocate(),
  kind: "card" as const,
  title,
});
export const inserts: Insert[] = [
  sample("Blocks", "Card", card("New card", "Share a detail about your work.")),
  sample("Blocks", "Text", {
    body: "Tell visitors what makes this place special.",
    heading: "A little more",
    id: allocate(),
    kind: "text",
  }),
  sample("Blocks", "Photo", { id: allocate(), kind: "media", media: images[0] }),
  sample("Blocks", "Gallery", examples.Gallery.document.content[0]),
  sample("Blocks", "FAQ", examples.FAQ.document.content[0]),
  ...(["stack", "row", "grid", "split"] as const).map((layout) =>
    sample("Layouts", layout[0].toUpperCase() + layout.slice(1), {
      children: [
        card("Lunch", "A daily menu from the market."),
        card("Dinner", "A seasonal menu to share."),
      ],
      gap: 24,
      id: allocate(),
      kind: "group",
      layout,
    }),
  ),
  ...options.map((option) => ({ ...option, kind: "Sections" as const })),
];

export function replaceDraft(sheet: Sheet, placement: string, section: PageForgeSectionDraft) {
  return { ...sheet, sections: { ...sheet.sections, [placement]: section } };
}

// Both click and drop validate the resulting draft. Only the Sections tab replaces content.
export function insertion(sheet: Sheet, cell: PageForgeLayoutCell, item: Insert) {
  const size = layoutSizes(sheet.layout).get(cell.id);
  if (!size || !sectionFits(size, item.minimum)) return null;
  const placement = cell.placementId;
  if (!placement || item.kind === "Sections") return () => place(sheet, cell, item.section);
  const section = sheet.sections[placement];
  const { document } = section;
  const preview = pageForgeSectionDraftSchema.safeParse({
    ...section,
    document: { ...document, content: [...document.content, ...item.section.document.content] },
  });
  if (!preview.success) return null;
  return () => {
    const node = copySection(item.section, allocate).document.content[0];
    const next = applySectionCommands(section, [
      { index: section.document.content.length, node, parentId: null, type: "insert" },
    ]);
    return replaceDraft(sheet, placement, next);
  };
}
