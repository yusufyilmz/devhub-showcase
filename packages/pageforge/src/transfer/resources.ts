import type {
  PageForgeBinding,
  PageForgeTransferDraft,
  PageForgeTransferResources,
} from "@internal/types/page";

type Pages = PageForgeTransferDraft["pages"];
function isAsset(key: string) {
  return key === "assetId" || key === "backgroundAssetId";
}

/** Only collect references in the active composition, including hidden blocks. */
export function pageForgeTransferAssetIds(pages: Pages) {
  const ids = new Set<string>();
  for (const page of pages) {
    JSON.stringify(page.design ?? page.sections, (key, value) => {
      if (isAsset(key) && typeof value === "string") ids.add(value);
      return value;
    });
  }
  return [...ids];
}

function checkBinding(
  resources: PageForgeTransferResources,
  pageId: string,
  binding: PageForgeBinding,
) {
  const source = resources.collections.find((item) => item.slug === binding.collection);
  if (
    !source ||
    source.kind !== binding.kind ||
    !source.pageIds.includes(pageId) ||
    !source.entries.some((entry) => entry.slug === binding.entry)
  )
    throw new RangeError("Missing linked collection entry");
}

export function remapResources(
  resources: PageForgeTransferResources,
  pages: Pages,
  pageIds: Map<string, string>,
  allocate: () => string,
) {
  const ids = new Map<string, string>();
  const assets = resources.assets.map((asset) => {
    const id = allocate();
    ids.set(asset.id, id);
    return { ...asset, id };
  });
  const collections = resources.collections.map((item) => ({
    ...item,
    pageIds: item.pageIds.map((id) => {
      const target = pageIds.get(id);
      if (!target) throw new RangeError("Unknown collection page");
      return target;
    }),
  }));
  const mapped = {
    assets,
    collections,
  };
  const used = new Set<string>();
  const linked = pages.map((page) => {
    if (collections.some((item) => item.slug === page.slug))
      throw new RangeError("Duplicate site path");
    return JSON.parse(
      JSON.stringify(page, (key, value) => {
        if (key === "binding") checkBinding(mapped, page.id, value);
        if (!isAsset(key)) return value;
        const target = ids.get(value);
        if (!target) throw new RangeError("Missing linked image");
        used.add(target);
        return target;
      }),
    ) as Pages[number];
  });
  if (used.size !== ids.size) throw new RangeError("Unreferenced image");
  return { pages: linked, resources: mapped };
}
