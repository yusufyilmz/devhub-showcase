import type { PageForgePageDraft, PageForgeSectionDraft } from "@internal/types/page";
import { visitPageForgeSectionIds } from "@internal/types/page";

import { transferDesign } from "../../document/transfer/design";
import { findStarterArtwork, type StarterArtwork } from "./starter-artwork";

type Composition = Extract<
  PageForgePageDraft["sections"][number]["document"],
  { kind: "composition" }
>;
type Section = PageForgePageDraft["sections"][number];
type Header = NonNullable<PageForgeSectionDraft["document"]["header"]>;
type Node = Composition["content"][number];
type Links = {
  /** Sample picture to the site's own copy. A picture that is missing is left out. */
  assets: ReadonlyMap<string, string>;
  /** Starter page to site page. A button to a page that is missing is left out. */
  pageIds: ReadonlyMap<string, string>;
};

/** The sample pictures a design shows, in page order. */
export function designArtwork(design: PageForgePageDraft): StarterArtwork[] {
  const ids = new Set<string>();
  for (const { backgroundAssetId } of design.document.groups)
    if (backgroundAssetId) ids.add(backgroundAssetId);
  for (const { document, id } of design.sections)
    if (document.kind === "composition")
      visitPageForgeSectionIds({ document, id }, (key, value) => {
        if (key === "assetId") ids.add(value);
      });
  return [...ids].flatMap((id) => findStarterArtwork(id) ?? []);
}

function keepActions<T extends Header["actions"]>(actions: T, { pageIds }: Links) {
  return actions?.filter(
    (action) =>
      !("destination" in action) ||
      action.destination.type !== "page" ||
      pageIds.has(action.destination.pageId),
  );
}

function keepNode(node: Node, links: Links): Node[] {
  if (node.kind === "group") {
    const children = node.children.flatMap((child) => keepNode(child, links));
    return [{ ...node, children: children as typeof node.children }];
  }
  if (node.kind === "media") {
    const assetId = links.assets.get(node.media.assetId);
    return assetId ? [{ ...node, media: { ...node.media, assetId } }] : [];
  }
  if (node.kind === "card" && node.media) {
    const { media, ...card } = node;
    const assetId = links.assets.get(media.assetId);
    return [assetId ? { ...card, media: { ...media, assetId } } : card];
  }
  return [node];
}

function keepSection(document: Composition, links: Links): Composition {
  const { header } = document;
  return {
    ...document,
    content: document.content.flatMap((node) => keepNode(node, links)),
    ...(header && { header: { ...header, actions: keepActions(header.actions, links) } }),
  };
}

function isEmpty({ document }: Section) {
  return (
    document.kind === "composition" &&
    !document.content.length &&
    !document.header &&
    !document.footer
  );
}

/** The parts of a design that the chosen pages and available pictures can fill. */
export function trimStarterDesign(design: PageForgePageDraft, links: Links): PageForgePageDraft {
  const sections = design.sections.map((section): Section => {
    const { document, id } = section;
    return document.kind === "composition"
      ? { document: keepSection(document, links), id }
      : section;
  });
  const empty = new Set(sections.filter(isEmpty).map(({ id }) => id));
  const groups = design.document.groups.flatMap(({ backgroundAssetId, leftPercent, ...row }) => {
    const assetId = backgroundAssetId && links.assets.get(backgroundAssetId);
    // A row that is only a picture has one empty section on top of it.
    if (assetId) return [{ ...row, backgroundAssetId: assetId, leftPercent }];
    const slots = row.slots.filter((slot) =>
      slot.placements.some(({ sectionId }) => !empty.has(sectionId)),
    );
    if (!slots.length) return [];
    return [{ ...row, slots, ...(slots.length === 2 && { leftPercent }) }];
  });
  const placed = new Set(
    groups.flatMap(({ slots }) =>
      slots.flatMap(({ placements }) => placements.map(({ sectionId }) => sectionId)),
    ),
  );
  return {
    document: { ...design.document, groups },
    sections: sections.filter(({ id }) => placed.has(id)),
  };
}

/** A starter's design with its own ids, linked to the new site's pages and pictures. */
export function instantiateStarterDesign(
  design: PageForgePageDraft,
  links: Links,
): PageForgePageDraft {
  return transferDesign(
    trimStarterDesign(design, links),
    new Map(links.pageIds),
    () => crypto.randomUUID(),
    true,
    "same-site",
  );
}
