import { z } from "zod";

import { readPageForgePublicAsset } from "@internal/lib/services/pageforge-releases";
import { pageForgeHandleSchema, pageForgeIdSchema } from "@internal/types";

import { isPageForgeEnabled } from "@/features/pageforge/access/builder-access";
import { pageForgeImageResponse } from "@/features/pageforge/media/image-rendition";

const ids = z.object({ assetId: pageForgeIdSchema, handle: pageForgeHandleSchema });

export async function GET(_request: Request, { params }: { params: Promise<z.input<typeof ids>> }) {
  const parsed = ids.safeParse(await params);
  if (!isPageForgeEnabled() || !parsed.success) return pageForgeImageResponse(null);
  return pageForgeImageResponse(
    await readPageForgePublicAsset(parsed.data.handle, parsed.data.assetId),
  );
}
