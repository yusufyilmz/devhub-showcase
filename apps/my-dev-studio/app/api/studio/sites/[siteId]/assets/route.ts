import { z } from "zod";

import { AuthAccessError, sameOrigin } from "@shared/auth";
import { PageForgePersistenceError } from "@shared/lib/repositories/pageforge";
import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";
import { logger } from "@shared/utils/logger";

import { isPageForgeEnabled } from "@/services/pageforge/builder-access";
import { sitePath } from "@/services/pageforge/builder-paths";
import { getPageForgeReleaseRepository } from "@/services/pageforge/get-draft-repository";
import { makePageForgeRendition, pageForgeImageLimit } from "@/services/pageforge/image-rendition";

export async function POST(request: Request, { params }: { params: Promise<{ siteId: string }> }) {
  if (!isPageForgeEnabled()) return new Response(null, { status: 404 });
  if (!sameOrigin(request)) return new Response(null, { status: 403 });
  const id = pageForgeIdSchema.safeParse((await params).siteId);
  if (!id.success) return new Response(null, { status: 404 });
  const length = request.headers.get("content-length");
  if (!length || !/^\d+$/.test(length)) return new Response(null, { status: 411 });
  // The page editor uploads with fetch and keeps its unsaved edits; forms get a redirect.
  const wantsJson = request.headers.get("accept")?.includes("application/json") ?? false;
  const back = (result: string, assetId?: string) =>
    wantsJson
      ? Response.json({ assetId, result }, { status: result === "uploaded" ? 201 : 422 })
      : Response.redirect(new URL(`${sitePath(id.data)}?media=${result}#images`, request.url), 303);
  if (Number(length) > pageForgeImageLimit + 8192) return back("invalid");
  try {
    const repository = await getPageForgeReleaseRepository();
    const form = await request.formData();
    const file = form.get("image");
    const label = z.string().trim().min(1).max(120).safeParse(form.get("label"));
    const allocation = pageForgeIdSchema.safeParse(form.get("requestId"));
    if (!(file instanceof File) || !label.success || !allocation.success) return back("invalid");
    const rendition = await makePageForgeRendition(file);
    const assetId = await repository.uploadAsset(id.data, label.data, rendition, allocation.data);
    return back("uploaded", assetId);
  } catch (error) {
    return uploadFailure(error, back);
  }
}

function uploadFailure(error: unknown, back: (result: string) => Response) {
  if (error instanceof AuthAccessError) return new Response(null, { status: 401 });
  if (error instanceof PageForgePersistenceError && error.code === "P0002")
    return new Response(null, { status: 404 });
  if (error instanceof PageForgePersistenceError && error.code === "PFG02") return back("paused");
  if (error instanceof PageForgePersistenceError && error.code === "PFG01") {
    logger.info("PageForge image quota reached");
    return back("capacity");
  }
  return back("invalid");
}
