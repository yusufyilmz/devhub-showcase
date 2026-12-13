import { safeLink } from "@shared/utils";
export function isNativeVideo(url: string | undefined): url is string {
  return Boolean(url && safeLink(url) && /\.(mp4|webm|ogg|ogv)(?:[?#]|$)/i.test(url));
}

export function isMediaUrl(url: string | undefined) {
  return Boolean(url && /^(https?:\/\/|\/(?!\/))/i.test(url) && !/[\\\t\r\n]/.test(url));
}
