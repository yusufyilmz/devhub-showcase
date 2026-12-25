import { discoveryClient } from "../../db/supabase";
import {
  listPageForgePublicPaths as listPublicPaths,
  PageForgeReleaseRepository,
  readPageForgePublicAsset as readPublicAsset,
  readPageForgePublicMotion as readPublicMotion,
  readPageForgeRelease as readRelease,
  reportPageForgeRelease as reportRelease,
} from "../../repositories/pageforge/releases";
import { requirePageForgeSession } from "./session";

/** Published releases, public paths, assets and reports */
export async function getPageForgeReleases() {
  const { client } = await requirePageForgeSession();
  const releases = new PageForgeReleaseRepository(client);
  return {
    change: releases.change.bind(releases),
    listAssets: releases.listAssets.bind(releases),
    readDraftAsset: releases.readDraftAsset.bind(releases),
    readDraftMotion: releases.readDraftMotion.bind(releases),
    review: releases.review.bind(releases),
    setAssetApproval: releases.setAssetApproval.bind(releases),
    setAudience: releases.setAudience.bind(releases),
    uploadAsset: releases.uploadAsset.bind(releases),
    uploadMotion: releases.uploadMotion.bind(releases),
  };
}

export async function readPageForgeRelease(handle: string, path: string) {
  const client = discoveryClient();
  return client ? readRelease(client, handle, path) : null;
}

export async function listPageForgePublicPaths() {
  const client = discoveryClient();
  return client ? listPublicPaths(client) : [];
}

export async function readPageForgePublicAsset(handle: string, assetId: string) {
  const client = discoveryClient();
  return client ? readPublicAsset(client, handle, assetId) : null;
}

export async function readPageForgePublicMotion(handle: string, assetId: string) {
  const client = discoveryClient();
  return client ? readPublicMotion(client, handle, assetId) : null;
}

export async function reportPageForgeRelease(
  handle: string,
  reason: "abuse" | "copyright" | "broken",
) {
  const client = discoveryClient();
  return client ? reportRelease(client, handle, reason) : false;
}
