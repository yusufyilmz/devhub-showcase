import { safeLink } from "@shared/utils";

export function isSectionImage(url: string | undefined): url is string {
  return Boolean(url && (safeLink(url) || /^\/(?![\\/])/.test(url)));
}

export function isNativeVideoSource(url: string | undefined): url is string {
  return isSectionImage(url) && /\.(mp4|webm|ogg|ogv)(?:[?#]|$)/i.test(url);
}
