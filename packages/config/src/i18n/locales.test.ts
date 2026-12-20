import { describe, expect, it } from "vitest";

import { isLocale, localeFromAcceptLanguage, resolveLocale } from "./locales";

describe("locale resolution", () => {
  it("uses the route first, then account, cookie, Accept-Language and English", () => {
    expect(resolveLocale({ account: "en", cookie: "en", route: "tr" })).toBe("tr");
    expect(resolveLocale({ account: "tr", route: "en" })).toBe("en");
    expect(resolveLocale({ acceptLanguage: "en", account: "tr", cookie: "en" })).toBe("tr");
    expect(resolveLocale({ acceptLanguage: "en", cookie: "tr" })).toBe("tr");
    expect(resolveLocale({ acceptLanguage: "tr-TR,tr;q=0.9" })).toBe("tr");
    expect(resolveLocale({})).toBe("en");
  });

  it("falls through invalid account and cookie values", () => {
    expect(resolveLocale({ acceptLanguage: "tr", account: "fr", cookie: "xx" })).toBe("tr");
    expect(resolveLocale({ account: 42, cookie: { value: "tr" } })).toBe("en");
    expect(resolveLocale({ account: null, cookie: "" })).toBe("en");
  });

  it("reads Accept-Language by quality and ignores unsupported languages", () => {
    expect(localeFromAcceptLanguage("fr-CA,fr;q=0.9,tr;q=0.8,en;q=0.7")).toBe("tr");
    expect(localeFromAcceptLanguage("tr;q=0,en;q=0.5")).toBe("en");
    expect(localeFromAcceptLanguage("de,es;q=0.8")).toBeUndefined();
    expect(localeFromAcceptLanguage("")).toBeUndefined();
    expect(localeFromAcceptLanguage(null)).toBeUndefined();
  });

  it("recognizes only declared locales", () => {
    expect(isLocale("tr")).toBe(true);
    expect(isLocale("es")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});
