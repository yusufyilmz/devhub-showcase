import { cache } from "react";

import { readPageForgeCollection } from "@internal/lib/services/pageforge-collections";
import { pageForgeHandleSchema, pageForgeSlugSchema } from "@internal/types";

import { isPageForgeEnabled } from "../access/builder-access";

export type CollectionQuery = { page?: string | string[]; tag?: string | string[] };

export function collectionPageUrl(index: string, tag: string, page: number) {
  const params = new URLSearchParams();
  if (tag) params.set("tag", tag);
  if (page > 1) params.set("page", String(page));
  return params.size ? `${index}?${params}` : index;
}

export const getPublicCollection = cache(
  async (
    rawHandle: string,
    rawSlug: string,
    rawEntry: string | undefined,
    rawTag: CollectionQuery["tag"],
    rawPage: CollectionQuery["page"],
  ) => {
    if (!isPageForgeEnabled()) return null;
    const handle = pageForgeHandleSchema.safeParse(rawHandle);
    const slug = pageForgeSlugSchema.safeParse(rawSlug);
    const entry =
      rawEntry === undefined
        ? { data: undefined, success: true as const }
        : pageForgeSlugSchema.safeParse(rawEntry);
    if (!handle.success || !slug.success || !entry.success) return null;
    const tag =
      !entry.data &&
      typeof rawTag === "string" &&
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(rawTag) &&
      rawTag.length <= 32
        ? rawTag
        : "";
    const page =
      !entry.data && typeof rawPage === "string" && /^\d{1,2}$/.test(rawPage)
        ? Math.min(42, Math.max(1, Number(rawPage)))
        : 1;
    const data = await readPageForgeCollection(handle.data, slug.data, entry.data, tag, page);
    return (
      data && {
        ...data,
        entry: entry.data ? data.entries[0] : undefined,
        handle: data.handle ?? handle.data,
        tag,
      }
    );
  },
);
