import { notFound, redirect } from "next/navigation";

import { getPageForgeDrafts } from "@internal/lib/services/pageforge-drafts";
import { AuthAccessError } from "@mydevstudio/services/auth";

import { env } from "../../../env";
import { pageForgeCreationLogin, pageForgeCreationReturn } from "./creation-return";

export function isPageForgeEnabled() {
  return env.PAGEFORGE_BUILDER === "true";
}

export async function requirePageForgeBuilder(next?: string) {
  if (!isPageForgeEnabled()) notFound();
  try {
    return await getPageForgeDrafts();
  } catch (error) {
    if (error instanceof AuthAccessError) {
      const path = pageForgeCreationReturn(next);
      redirect(path ? pageForgeCreationLogin(path) : "/login");
    }
    throw error;
  }
}
