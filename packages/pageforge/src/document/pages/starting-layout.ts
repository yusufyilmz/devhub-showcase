import { z } from "zod";

import {
  type PageForgePageDraft,
  pageForgeAuthoringSlugSchema,
  pageForgePageDraftSchema,
} from "@internal/types/page";

import { createSectionCatalog } from "../../catalog/sections/catalog";

export const startingLayouts = ["single", "split", "cover"] as const;
// Only self-contained catalog entries can start a page before it has media or links.
export const startingSections = [
  "Hero",
  "Profile",
  "Work",
  "Services",
  "Service list",
  "Service accordion",
  "FAQ",
  "Contact",
] as const;
const selectionSchema = z.strictObject({
  layout: z.enum(startingLayouts),
  sections: z
    .array(z.enum(startingSections))
    .max(startingSections.length)
    .refine((entries) => new Set(entries).size === entries.length),
});
export type StartingSection = (typeof startingSections)[number];
export type StartingLayout = (typeof startingLayouts)[number];

type Row = PageForgePageDraft["document"]["groups"][number];

function slot(): Row["slots"][number] {
  return { id: crypto.randomUUID(), placements: [] };
}

function rows(layout: StartingLayout): Row[] {
  const row = { id: crypto.randomUUID(), slots: [slot()] };
  if (layout === "split") return [{ ...row, slots: [slot(), slot()] }];
  if (layout === "cover")
    return [{ id: crypto.randomUUID(), minHeight: "full", slots: [slot()], width: "bleed" }, row];
  return [row];
}

/** Generate from the registered samples, never accept document JSON from a create form.
 * A split starts with one section on the left, a cover with a full-width opening row.
 * The remainder follows in reading order in the second slot or row. */
export function createStartingLayout(title: string, input: unknown) {
  const selection = selectionSchema.parse(input);
  const groups = rows(selection.layout);
  const slots = groups.flatMap((group) => group.slots);
  const catalog = selection.sections.length ? createSectionCatalog([]) : [];
  const sections = selection.sections.map((name, index) => {
    const section = catalog.find((item) => item.kind === name)?.draft;
    const target = slots[Math.min(index, slots.length - 1)];
    if (!section || !target) throw new RangeError("Unavailable starting section");
    target.placements.push({
      id: crypto.randomUUID(),
      presentation: { surface: "plain", variant: "composition", width: "contained" },
      sectionId: section.id,
      visible: true,
    });
    return section;
  });
  const design = pageForgePageDraftSchema.parse({
    document: { groups, schemaVersion: 2, title },
    sections,
  });
  return { design, selection };
}

export function draftPageSlug(name: string, requestId: string) {
  const slug = name
    .toLowerCase()
    .replaceAll("ı", "i")
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 52)
    .replace(/^-|-$/g, "");
  return pageForgeAuthoringSlugSchema.safeParse(slug).success
    ? slug
    : `page-${requestId.slice(0, 8)}`;
}
