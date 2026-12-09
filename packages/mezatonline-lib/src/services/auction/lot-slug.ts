export const lotSlugRegex = /^[a-z0-9-]{1,80}$/;

export function lotSlug(value: unknown) {
  return typeof value === "string" && lotSlugRegex.test(value) ? value : "clock";
}
