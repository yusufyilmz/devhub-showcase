import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { newPagePath, newSitePath } from "./builder-paths";

export const pageForgeReturnCookie = "pageforge-create-return";

export function pageForgeCreationReturn(value: string | undefined) {
  if (value === newSitePath) return value;
  const siteId = value?.match(/^\/studio\/sites\/([^/]+)\/pages\/new$/)?.[1];
  const parsed = pageForgeIdSchema.safeParse(siteId);
  return parsed.success ? newPagePath(parsed.data) : undefined;
}

export function pageForgeCreationLogin(path: string) {
  return `/login?next=${encodeURIComponent(path)}`;
}
