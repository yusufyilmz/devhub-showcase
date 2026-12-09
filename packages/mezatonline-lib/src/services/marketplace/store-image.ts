import type { MemberStoreDesign } from "../../repositories/profiles";

export function isStoreImageUrl(value: string) {
  if (!value || value.length > 500 || !value.startsWith("https://") || /\s/.test(value))
    return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname && !url.username && !url.password);
  } catch {
    return false;
  }
}

export function isMemberStoreDesign(value: unknown): value is MemberStoreDesign {
  if (!value || typeof value !== "object") return false;
  const design = value as MemberStoreDesign;
  return (
    (design.accent === "indigo" || design.accent === "teal" || design.accent === "amber") &&
    (design.appearance === "light" || design.appearance === "dark") &&
    (design.layout === "classic" || design.layout === "grid") &&
    Array.isArray(design.gallery)
  );
}

export function previewStoreImages(urls: string[]) {
  return [...new Set(urls.map((url) => url.trim()).filter(isStoreImageUrl))].slice(0, 4);
}
