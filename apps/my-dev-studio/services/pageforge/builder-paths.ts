export const sitesPath = "/studio/sites";
export const sitePath = (siteId: string) => `${sitesPath}/${siteId}`;
export const pagePath = (siteId: string, pageId: string) => `${sitePath(siteId)}/pages/${pageId}`;
export const previewPath = (siteId: string, pageId: string) =>
  `${pagePath(siteId, pageId)}/preview`;
export const draftApiPath = (siteId: string, pageId: string) => `/api${pagePath(siteId, pageId)}`;

export const releasePath = (siteId: string) => `${sitePath(siteId)}/release`;
export const publicSitePath = (handle: string, path = "") =>
  `/s/${handle}${path ? `/${path}` : ""}`;
export const draftAssetPath = (siteId: string, id: string) =>
  `/api/studio/sites/${siteId}/assets/${id}`;
export const publicAssetPath = (handle: string, id: string) =>
  `/api/pageforge/media/${handle}/${id}`;
