import { describe, expect, it } from "vitest";

import { getPageChrome } from "./page-chrome";

const path = (url: string) => url.split("/").filter(Boolean);

describe("getPageChrome", () => {
  it("tells the home page from the legal pages", () => {
    expect(getPageChrome(path("/"))).toEqual({ kind: "home", locale: "en" });
    expect(getPageChrome(path("/tr"))).toEqual({ kind: "home", locale: "tr" });
    for (const url of ["/auth/privacy", "/auth/terms"])
      expect(getPageChrome(path(url))).toEqual({ kind: "legal", path: url });
  });

  it("gives the login screen the public header and footer", () => {
    expect(getPageChrome(path("/login"))).toEqual({ kind: "legal", path: "/login" });
  });

  it("shows nothing on the home chat preview", () => {
    expect(getPageChrome(path("/"), { chat: "preview" })).toBeNull();
  });

  it("shows the Studio header on Studio screens and editors", () => {
    for (const url of [
      "/studio",
      "/studio/sites/a/pages/b",
      "/studio/sites/a/pages/b/edit",
      "/john/edit",
      "/john/review",
    ])
      expect(getPageChrome(path(url)), url).toEqual({ kind: "studio", path: url });
  });

  it("shows nothing on the Studio chat and page preview", () => {
    expect(getPageChrome(path("/studio/chat"))).toBeNull();
    expect(getPageChrome(path("/studio/sites/a/pages/b/preview"))).toBeNull();
  });

  it("shows nothing on published sites and every other page", () => {
    for (const url of [
      "/john",
      "/john/about",
      "/john/access",
      "/john/chat",
      "/john/studio",
      "/john/blog/edit",
      "/portfolios/examples/engineer",
      "/studio-engineer",
      "/trx",
      "/auth/other",
    ])
      expect(getPageChrome(path(url)), url).toBeNull();
  });
});
