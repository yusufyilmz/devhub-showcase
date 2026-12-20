import { notFound } from "next/navigation";
import { cache } from "react";

import { ZodError } from "zod";

import { isLocale } from "@internal/config/i18n";
import { readPageForgeRelease } from "@internal/lib/services/pageforge-releases";
import { pageForgeHandleSchema, pageForgeSlugSchema } from "@internal/types";

import { isPageForgeEnabled } from "../access/builder-access";

const readPublicRelease = cache(async (rawHandle: string, rawPath: string) => {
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
  try {
    const release = await readPageForgeRelease(
      handle.data,
      path.map((part) => part.data).join("/"),
    );
    return release && { ...release, handle: release.handle ?? handle.data };
  } catch (error) {
    // Only an absent release permits a portfolio or collection lookup.
    if (error instanceof ZodError) return "unreadable" as const;
    throw error;
  }
});

export async function getPublicRelease(handle: string, path: string) {
  const release = await readPublicRelease(handle, path);
  if (release === "unreadable") notFound();
  return release;
}

export async function getPublicPageForgePresentation(pathname: string) {
  const [, handle = "", ...parts] = pathname.split("/");
  const home = await readPublicRelease(handle, "");
  if (!home) return null;
  // The root layout needs a neutral presentation. The route owns the 404.
  if (home === "unreadable") return { documentLanguage: "en" };
  const page = parts.length
    ? await readPublicRelease(handle, parts.filter(Boolean).join("/"))
    : home;
  const locale = page === "unreadable" ? undefined : page?.locale;
  return { documentLanguage: locale ?? home.settings.language ?? "en" };
}
