import { z } from "zod";

import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@internal/types";
import { AuthAccessError } from "@mydevstudio/services/auth";

import { isPageForgeEnabled } from "@/features/pageforge/access/builder-access";
import { pageForgeImageResponse } from "@/features/pageforge/media/image-rendition";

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
