import { z } from "zod";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@internal/types";
import { logger } from "@internal/utils/logger";
import { AuthAccessError, sameOrigin } from "@mydevstudio/services/auth";

import { isPageForgeEnabled } from "../../../../../../features/pageforge/access/builder-access";
import {
  makePageForgeRendition,
  pageForgeImageLimit,
} from "../../../../../../features/pageforge/media/image-rendition";
import {
  MotionUnavailableError,
  makePageForgeMotion,
} from "../../../../../../features/pageforge/media/motion-rendition";
import { sitePath } from "../../../../../../features/pageforge/routes";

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
    const releases = await getPageForgeReleases();
    const form = await request.formData();
    const motion = form.has("motion");
    if (motion && form.has("image")) return back("invalid");
    const file = form.get(motion ? "motion" : "image");
    const label = z.string().trim().min(1).max(120).safeParse(form.get("label"));
    const allocation = pageForgeIdSchema.safeParse(form.get("requestId"));
    if (!(file instanceof File) || !label.success || !allocation.success) return back("invalid");
    if (motion) {
      // Verify site ownership before spending CPU on conversion. The write checks again.
      if (!(await releases.review(id.data))) return new Response(null, { status: 404 });
      const media = await makePageForgeMotion(file);
      return back(
        "uploaded",
        await releases.uploadMotion(id.data, label.data, media, allocation.data),
      );
    }
    const rendition = await makePageForgeRendition(file);
    const assetId = await releases.uploadAsset(id.data, label.data, rendition, allocation.data);
    return back("uploaded", assetId);
  } catch (error) {
    return uploadFailure(error, back);
  }
}

function uploadFailure(error: unknown, back: (result: string) => Response) {
  if (error instanceof MotionUnavailableError) return back("unavailable");
  if (error instanceof AuthAccessError) return new Response(null, { status: 401 });
  if (error instanceof PageForgePersistenceError && error.code === "P0002")
    return new Response(null, { status: 404 });
  if (error instanceof PageForgePersistenceError && error.code === "PFG02") return back("paused");
  if (error instanceof PageForgePersistenceError && error.code === "PFG01") {
    logger.info("PageForge media quota reached");
    return back("capacity");
  }
  return back("invalid");
}
