import { notFound, redirect } from "next/navigation";

import { AuthAccessError } from "@shared/auth";

import { env } from "@/env";

import { getPageForgeDraftRepository } from "./get-draft-repository";

export function isPageForgeEnabled() {
  return env.PAGEFORGE_BUILDER === "true";
}

export async function requirePageForgeBuilder() {
  if (!isPageForgeEnabled()) notFound();
  try {
    return await getPageForgeDraftRepository();
  } catch (error) {
    if (error instanceof AuthAccessError) redirect("/login");
    throw error;
  }
}
