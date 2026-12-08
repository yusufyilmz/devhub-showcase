import { z } from "zod";

import { AuthAccessError } from "@shared/auth";
import { getPageForgeReleases } from "@shared/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@shared/types";

import { isPageForgeEnabled } from "@/services/pageforge/builder-access";
import { pageForgeImageResponse } from "@/services/pageforge/image-rendition";

const ids = z.object({ assetId: pageForgeIdSchema, siteId: pageForgeIdSchema });

export async function GET(_request: Request, { params }: { params: Promise<z.input<typeof ids>> }) {
  const parsed = ids.safeParse(await params);
  if (!isPageForgeEnabled() || !parsed.success) return pageForgeImageResponse(null);
  try {
    const releases = await getPageForgeReleases();
    return pageForgeImageResponse(
      await releases.readDraftAsset(parsed.data.siteId, parsed.data.assetId),
    );
  } catch (error) {
    if (error instanceof AuthAccessError) return pageForgeImageResponse(null);
    throw error;
  }
}
