import { safeLink as isWebLink } from "../../utils/safe-link";

export function isSectionImage(url: string | undefined): url is string {
  return Boolean(url && (isWebLink(url) || /^\/(?![\\/])/.test(url)));
}

export function isNativeVideoSource(url: string | undefined): url is string {
  return isSectionImage(url) && /\.(mp4|webm|ogg|ogv)(?:[?#]|$)/i.test(url);
}
