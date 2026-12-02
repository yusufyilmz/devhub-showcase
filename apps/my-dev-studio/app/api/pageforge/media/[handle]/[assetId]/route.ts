import { z } from "zod";

import { readPageForgePublicAsset } from "@shared/lib/repositories/pageforge-releases";
import { pageForgeHandleSchema, pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { isPageForgeEnabled } from "@/services/pageforge/builder-access";
import { pageForgeImageResponse } from "@/services/pageforge/image-rendition";

const ids = z.object({ assetId: pageForgeIdSchema, handle: pageForgeHandleSchema });

export async function GET(_request: Request, { params }: { params: Promise<z.input<typeof ids>> }) {
  const parsed = ids.safeParse(await params);
  if (!isPageForgeEnabled() || !parsed.success) return pageForgeImageResponse(null);
  return pageForgeImageResponse(
    await readPageForgePublicAsset(parsed.data.handle, parsed.data.assetId),
  );
}
