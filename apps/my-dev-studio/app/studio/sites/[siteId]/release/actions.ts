"use server";

import { notFound, redirect } from "next/navigation";

import { z } from "zod";

import { PageForgePersistenceError } from "@shared/lib/repositories/pageforge";
import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { releasePath } from "@/services/pageforge/builder-paths";
import { getPageForgeReleaseRepository } from "@/services/pageforge/get-draft-repository";

export async function changeRelease(
  siteId: string,
  operation: "publish" | "withdraw" | "restore",
  restoreId: string | undefined,
  form: FormData,
) {
  await requirePageForgeBuilder();
  const repository = await getPageForgeReleaseRepository();
  const id = pageForgeIdSchema.parse(siteId);
  const input = z
    .object({ request: pageForgeIdSchema, token: z.string().regex(/^[a-f0-9]{32}$/) })
    .safeParse({ request: form.get("request"), token: form.get("token") });
  if (!input.success) redirect(`${releasePath(id)}?result=stale`);
  try {
    await repository.change(id, operation, input.data.token, input.data.request, restoreId);
  } catch (error) {
    if (!(error instanceof PageForgePersistenceError)) throw error;
    if (error.code === "PFG02") redirect(`${releasePath(id)}?result=paused`);
    if (error.code === "P0002") notFound();
    const reason =
      error.code === "40001" ? "stale" : error.code === "23505" ? "reserved" : "blocked";
    redirect(`${releasePath(id)}?result=${reason}`);
  }
  redirect(`${releasePath(id)}?result=${operation}`);
}
