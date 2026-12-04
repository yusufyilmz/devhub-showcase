import { cache } from "react";

import { isLocale } from "@shared/i18n";
import { readPageForgeRelease } from "@shared/lib/repositories/pageforge-releases";
import { pageForgeHandleSchema, pageForgeSlugSchema } from "@shared/lib/schemas/pageforge";

import { isPageForgeEnabled } from "./builder-access";

export const getPublicRelease = cache(async (rawHandle: string, rawPath: string) => {
  if (!isPageForgeEnabled()) return null;
  const handle = pageForgeHandleSchema.safeParse(rawHandle);
  const parts = rawPath ? rawPath.split("/") : [];
  const path = parts.map((part) => pageForgeSlugSchema.safeParse(part));
  if (
    !handle.success ||
    path.some((part) => !part.success) ||
    (parts.length > 1 && (parts.length !== 2 || !isLocale(parts[0])))
  )
    return null;
  const release = await readPageForgeRelease(handle.data, path.map((part) => part.data).join("/"));
  return release && { ...release, handle: release.handle ?? handle.data };
});

export async function getPublicPageForgePresentation(pathname: string) {
  const [, handle = "", ...parts] = pathname.split("/");
  const home = await getPublicRelease(handle, "");
  if (!home) return null;
  const page = parts.length
    ? await getPublicRelease(handle, parts.filter(Boolean).join("/"))
    : home;
  return { documentLanguage: page?.locale ?? home.settings.language ?? "en" };
}
