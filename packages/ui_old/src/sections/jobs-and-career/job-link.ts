import { safeLink } from "@shared/utils";

export function isJobLink(href: string) {
  return safeLink(href) || /^\/(?![/\\])[^\s\\]*$/u.test(href);
}
