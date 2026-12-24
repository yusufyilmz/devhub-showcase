import { createSectionCatalog } from "@internal/pageforge/catalog";
import { createStartingLayout, pageEditor } from "@internal/pageforge/pages";
import { reviewPageLayout } from "@internal/pageforge/pages/assistant";
import {
  applySectionCommands,
  copySection,
  readSection,
  type SectionCommand,
  serializeSection,
} from "@internal/pageforge/sections";
import { type PageForgeSectionDraft, pageForgeBuilderSnapshotSchema } from "@internal/types/page";

export function editCatalogCopy(source: PageForgeSectionDraft, title: string) {
  const copy = copySection(source, () => crypto.randomUUID());
  const commands: SectionCommand[] = [
    { fields: { header: { enabled: true, title } }, type: "set" },
  ];
  const first = copy.document.content[0];
  if (first?.kind === "group" && first.children[1])
    commands.push({ id: first.children[1].id, index: 0, parentId: first.id, type: "move" });
  else if (first && (first.kind === "links" || first.kind === "faq") && first.items[1])
    commands.push({ id: first.items[1].id, index: 0, type: "move-item" });
  else if (first?.kind === "gallery" && first.images[1])
    commands.push({ id: first.images[1].id, index: 0, type: "move-item" });
  else if (copy.document.content[1])
    commands.push({ id: copy.document.content[1].id, index: 0, parentId: null, type: "move" });
  const edited = applySectionCommands(copy, commands);
  return readSection(serializeSection(edited));
}

export function mediaPortfolio() {
  const { after } = reviewPageLayout(
    { document: { groups: [], schemaVersion: 2, title: "Media portfolio" }, sections: [] },
    undefined,
    {
      kind: "page-create",
      layout: "cover",
      missingFacts: [],
      sections: ["Hero", "Work", "Contact"],
      summary: "Introduce the work with a cover.",
    },
  );
  const design = structuredClone(after);
  const video = createSectionCatalog([]).find((entry) => entry.kind === "Video hero")?.draft;
  const hero = design.sections[0];
  if (!video || !hero) throw new Error("Missing portfolio hero");
  // Replace only the hero after accepting a reviewed layout. All placements stay intact.
  pageEditor.updateSection(design, {
    ...editCatalogCopy(video, "New perspectives"),
    id: hero.id,
  });
  return design;
}

export async function showroom(saveAndRead: (preset: unknown) => Promise<unknown>) {
  const { design } = createStartingLayout("Showroom", { layout: "cover", sections: ["Hero"] });
  const products = createSectionCatalog([]).find(
    (entry) => entry.kind === "Filtered shop grid",
  )?.draft;
  const row = design.document.groups[1];
  const slot = row?.slots[0];
  if (!products || !row || !slot) throw new Error("Missing showroom layout");
  const selected = editCatalogCopy(products, "Studio favourites");
  const preset = { kind: "section-template", name: "Lights", schemaVersion: 1, section: selected };
  const { record } = pageForgeBuilderSnapshotSchema.parse(await saveAndRead(preset));
  if (record.kind !== "section-template") throw new Error("Missing saved products");
  const copy = copySection(record.section, () => crypto.randomUUID());
  const grid = copy.document.content[0];
  if (grid?.kind !== "group") throw new Error("Missing product grid");
  grid.gap = 32;
  pageEditor.insertPageSection(design, products, {
    rowId: row.id,
    side: "inside",
    slotId: slot.id,
  });
  pageEditor.insertPageSection(design, copy);
  return design;
}
