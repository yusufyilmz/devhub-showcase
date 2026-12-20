import {
  type PageForgeSectionDraft,
  type PageForgeSectionItem,
  type PageForgeSectionNode,
  type PageForgeSectionReference,
  pageForgeIdSchema,
  pageForgeSectionDraftSchema,
  visitPageForgeSectionIds,
} from "@internal/types/page";

type Tree = PageForgeSectionDraft | PageForgeSectionNode | PageForgeSectionItem;

export type SectionResources = {
  assets: readonly string[];
  pages: readonly string[];
  collections: readonly string[];
};

export function checkSectionReferences(
  section: PageForgeSectionDraft,
  host: Partial<SectionResources>,
) {
  const refs = sectionReferences(section);
  if (
    refs.assetId.some((key) => !host.assets?.includes(key)) ||
    refs.pageId.some((key) => !host.pages?.includes(key)) ||
    refs.collectionId.some((key) => !host.collections?.includes(key))
  )
    throw new RangeError("Ineligible section reference");
}

export function sectionReferences(section: Tree) {
  const references: Record<PageForgeSectionReference, string[]> = {
    assetId: [],
    collectionId: [],
    id: [],
    nodeId: [],
    pageId: [],
  };
  visitPageForgeSectionIds(section, (key, value) => references[key].push(value));
  return references;
}

/** Commands carry allocated IDs in schema order so retries never allocate again. */
export function remapSectionIds(
  source: Tree,
  ids: string[],
  reserved: ReadonlySet<string>,
): unknown {
  const previous = sectionReferences(source).id;
  if (
    ids.length !== previous.length ||
    new Set(ids).size !== ids.length ||
    ids.some((id) => reserved.has(id))
  )
    throw new RangeError("Supply one fresh ID per copied entry");
  const replacements = new Map(previous.map((id, index) => [id, ids[index]]));
  // Only identity and local node references change. A URL, asset or label can contain identical text.
  return JSON.parse(
    JSON.stringify(source, (key, value) =>
      key === "id" || key === "nodeId" ? (replacements.get(value) ?? value) : value,
    ),
  );
}

export function copySection(
  section: PageForgeSectionDraft,
  allocate: () => string,
): PageForgeSectionDraft {
  const source = pageForgeSectionDraftSchema.parse(section);
  const previous = sectionReferences(source).id;
  const ids = previous.map(() => pageForgeIdSchema.parse(allocate()));
  return pageForgeSectionDraftSchema.parse(remapSectionIds(source, ids, new Set(previous)));
}
