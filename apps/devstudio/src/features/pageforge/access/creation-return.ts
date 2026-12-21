import { pageForgeIdSchema } from "@internal/types";

import { appConfig } from "../../../config";
import { newPagePath, newSitePath } from "../routes";

export const pageForgeReturnCookie = appConfig.cookies.pageForgeReturn.name;

export function pageForgeCreationReturn(value: string | undefined) {
  if (value === newSitePath) return value;
  const siteId = value?.match(/^\/studio\/sites\/([^/]+)\/pages\/new$/)?.[1];
  const parsed = pageForgeIdSchema.safeParse(siteId);
  return parsed.success ? newPagePath(parsed.data) : undefined;
}

export function pageForgeCreationLogin(path: string) {
  return `/login?next=${encodeURIComponent(path)}`;
}
