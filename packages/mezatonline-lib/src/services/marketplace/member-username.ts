const reserved = new Set([
  "account",
  "admin",
  "api",
  "auctions",
  "auth",
  "catalog",
  "profile",
  "robots",
  "sitemap",
  "stores",
  "theme",
]);

export function isMemberUsername(value: string) {
  return /^[a-z0-9_]{3,30}$/.test(value) && !reserved.has(value);
}
