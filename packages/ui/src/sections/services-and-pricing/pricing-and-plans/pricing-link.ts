import { safeLink } from "@shared/utils";

export function isPricingLink(href: string) {
  return safeLink(href) || /^\/(?![\\/])/.test(href) || href.startsWith("#");
}
