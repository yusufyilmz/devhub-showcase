import { notFound, redirect } from "next/navigation";

import { AuthAccessError } from "@shared/auth";

import { env } from "@/env";

import { pageForgeCreationLogin, pageForgeCreationReturn } from "./creation-return";
import { getPageForgeDraftRepository } from "./get-draft-repository";

export function isPageForgeEnabled() {
  return env.PAGEFORGE_BUILDER === "true";
}

export async function requirePageForgeBuilder(next?: string) {
  if (!isPageForgeEnabled()) notFound();
  try {
    return await getPageForgeDraftRepository();
  } catch (error) {
    if (error instanceof AuthAccessError) {
      const path = pageForgeCreationReturn(next);
      redirect(path ? pageForgeCreationLogin(path) : "/login");
    }
    throw error;
  }
}
