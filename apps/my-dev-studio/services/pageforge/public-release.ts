import { cache } from "react";

import { readPageForgeRelease } from "@shared/lib/repositories/pageforge-releases";
import { pageForgeHandleSchema, pageForgeSlugSchema } from "@shared/lib/schemas/pageforge";

import { isPageForgeEnabled } from "./builder-access";

export const getPublicRelease = cache(async (rawHandle: string, rawPath: string) => {
  if (!isPageForgeEnabled()) return null;
  const handle = pageForgeHandleSchema.safeParse(rawHandle);
  const path = rawPath
    ? pageForgeSlugSchema.safeParse(rawPath)
    : { data: "", success: true as const };
  if (!handle.success || !path.success) return null;
  const release = await readPageForgeRelease(handle.data, path.data);
  return release && { ...release, handle: handle.data };
});
