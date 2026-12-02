import { z } from "zod";

import { AuthAccessError } from "@shared/auth";
import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { isPageForgeEnabled } from "@/services/pageforge/builder-access";
import { getPageForgeReleaseRepository } from "@/services/pageforge/get-draft-repository";
import { pageForgeImageResponse } from "@/services/pageforge/image-rendition";

const ids = z.object({ assetId: pageForgeIdSchema, siteId: pageForgeIdSchema });

export async function GET(_request: Request, { params }: { params: Promise<z.input<typeof ids>> }) {
  const parsed = ids.safeParse(await params);
  if (!isPageForgeEnabled() || !parsed.success) return pageForgeImageResponse(null);
  try {
    const repository = await getPageForgeReleaseRepository();
    return pageForgeImageResponse(
      await repository.readDraftAsset(parsed.data.siteId, parsed.data.assetId),
    );
  } catch (error) {
    if (error instanceof AuthAccessError) return pageForgeImageResponse(null);
    throw error;
  }
}
