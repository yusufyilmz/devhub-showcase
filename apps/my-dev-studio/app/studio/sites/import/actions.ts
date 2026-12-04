"use server";

import { redirect } from "next/navigation";

import { PageForgePersistenceError } from "@shared/lib/repositories/pageforge";
import { pageForgeHandleSchema, pageForgeIdSchema } from "@shared/lib/schemas/pageforge";
import { clonePageForgeDraft } from "@shared/lib/services/pageforge-transfer";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { sitePath, sitesPath } from "@/services/pageforge/builder-paths";
import {
  PageForgeSourceUnavailable,
  reviewPageForgeSource,
  type TransferReview,
} from "@/services/pageforge/transfer-source";

const importPath = `${sitesPath}/import`;

export async function reviewSiteImport(
  _previous: TransferReview | null,
  form: FormData,
): Promise<TransferReview> {
  await requirePageForgeBuilder();
  try {
    return { ...(await reviewPageForgeSource(form)), requestId: crypto.randomUUID() };
  } catch (error) {
    return {
      error:
        error instanceof PageForgeSourceUnavailable
          ? "There is no available portfolio for this source."
          : "Choose a supported file under 500 KB or select the portfolio fields you want to copy.",
    };
  }
}

export async function applySiteImport(form: FormData) {
  const repository = await requirePageForgeBuilder();
  const handle = pageForgeHandleSchema.safeParse(form.get("handle"));
  const requestId = pageForgeIdSchema.safeParse(form.get("requestId"));
  if (!handle.success || !requestId.success || form.get("confirmed") !== "yes")
    redirect(`${importPath}?error=invalid`);

  const source = await reviewPageForgeSource(form).catch(() => null);
  if (!source || source.digest !== form.get("digest")) redirect(`${importPath}?error=changed`);
  const draft = clonePageForgeDraft(source.draft);
  const usage = await repository.usage();
  if (usage && draft.pages.length > usage.pages.limit) redirect(`${importPath}?error=capacity`);
  let site: string;
  try {
    site = await repository.applyTemplate("site-import@1", handle.data, draft, undefined, {
      id: requestId.data,
      selection: { digest: source.digest },
    });
  } catch (error) {
    if (!(error instanceof PageForgePersistenceError)) throw error;
    const reason = (
      {
        "22023": "invalid",
        "23505": "duplicate",
        PFG01: "capacity",
        PFG02: "paused",
      } as Record<string, string>
    )[error.code];
    if (!reason) throw error;
    redirect(`${importPath}?error=${reason}`);
  }
  redirect(sitePath(site));
}
