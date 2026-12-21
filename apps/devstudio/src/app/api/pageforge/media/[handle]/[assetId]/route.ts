import { z } from "zod";

import {
  readPageForgePublicAsset,
  readPageForgePublicMotion,
} from "@internal/lib/services/pageforge-releases";
import { pageForgeHandleSchema, pageForgeIdSchema } from "@internal/types";

import { isPageForgeEnabled } from "../../../../../../features/pageforge/access/builder-access";
import { pageForgeImageResponse } from "../../../../../../features/pageforge/media/image-rendition";
import { motionResponse } from "../../../../../../features/pageforge/media/motion-response";

const ids = z.object({ assetId: pageForgeIdSchema, handle: pageForgeHandleSchema });

export async function GET(request: Request, { params }: { params: Promise<z.input<typeof ids>> }) {
  const parsed = ids.safeParse(await params);
  if (!isPageForgeEnabled() || !parsed.success) return pageForgeImageResponse(null);
  if (new URL(request.url).searchParams.get("motion") === "1") {
    const encoded = await readPageForgePublicMotion(parsed.data.handle, parsed.data.assetId);
    return motionResponse(encoded, request.headers.get("range"));
  }
  return pageForgeImageResponse(
    await readPageForgePublicAsset(parsed.data.handle, parsed.data.assetId),
  );
}
