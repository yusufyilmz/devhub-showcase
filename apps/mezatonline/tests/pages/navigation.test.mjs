import { renderToStaticMarkup } from "react-dom/server";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { JSDOM } from "jsdom";

import MarketplaceLayout from "../../app/[locale]/(marketplace)/layout";
import AdminLayout from "../../app/[locale]/admin/layout";
import LocaleLayout from "../../app/[locale]/layout";
import SignInLayout from "../../app/[locale]/sign-in/layout";
import SignInPage from "../../app/[locale]/sign-in/page";

const { readVerifiedSession, route } = vi.hoisted(() => ({
  readVerifiedSession: vi.fn(),
  route: { pathname: "/en", search: "" },
}));

vi.mock("@/app/auth/session", () => ({ readVerifiedSession }));
vi.mock("next/navigation", () => ({
  notFound: vi.fn(),
  usePathname: () => route.pathname,
  useSearchParams: () => new URLSearchParams(route.search),
}));

const params = Promise.resolve({ locale: "en" });

describe("pilot navigation", () => {
  beforeEach(() => {
    readVerifiedSession.mockReset().mockResolvedValue(null);
    route.pathname = "/en";
    route.search = "";
  });

  it.each(["en", "tr"])("renders the document language for %s before hydration", async (locale) => {
    const layout = await LocaleLayout({ children: "Pilot", params: Promise.resolve({ locale }) });
    expect(renderToStaticMarkup(layout)).toContain(`<html lang="${locale}">`);
  });

  it("renders exactly one marketplace banner, main and footer around the home page", async () => {
    const shell = await MarketplaceLayout({ children: "Home", params });
    const { window } = new JSDOM(
      renderToStaticMarkup(await LocaleLayout({ children: shell, params })),
    );
    try {
      const { document } = window;
      const landmarks = document.querySelectorAll("body > * > :is(header, main, footer)");
      expect([...landmarks].map((element) => element.tagName)).toEqual([
        "HEADER",
        "MAIN",
        "FOOTER",
      ]);
      expect(document.querySelector('header a[href="/en/sign-in"]')).not.toBeNull();
      expect(document.querySelector('header a[href="/en/account/items"]')).toBeNull();
      expect(document.querySelector('header [aria-label="My account"]')).toBeNull();
      expect(
        [...document.querySelectorAll("footer nav a")].map((link) => link.getAttribute("href")),
      ).toEqual([
        "/en/auctions",
        "/en/auctions?category=antiques-and-collectibles",
        "/en/auctions?category=clothing-and-accessories",
        "/en/auctions?category=electronics",
        "/en/auctions?category=home-and-living",
        "/en/listing-policy",
      ]);
    } finally {
      window.close();
    }
  });

  it("renders a single account trigger and the selling entry for a verified member", async () => {
    const rpc = vi.fn().mockResolvedValue({ data: false, error: null });
    readVerifiedSession.mockResolvedValue({
      client: {
        from: () => ({
          select: () => ({
            eq: () => ({
              maybeSingle: async () => ({ data: { username: "member" }, error: null }),
            }),
          }),
        }),
        rpc,
      },
      email: "member@example.com",
      userId: "member",
    });
    route.pathname = "/en/account/items";
    route.search = "item=draft-123&lot=clock";
    const shell = await MarketplaceLayout({ children: "Drafts", params });
    const { window } = new JSDOM(renderToStaticMarkup(shell));
    try {
      const { document } = window;
      expect(document.querySelectorAll('header button[aria-label="My account"]')).toHaveLength(1);
      expect(document.querySelector('header a[href="/en/sign-in"]')).toBeNull();
      expect(
        document.querySelector('header a[aria-current="page"][href="/en/account/items?lot=clock"]'),
      ).not.toBeNull();
      expect(document.querySelector('header a[aria-label="Turkish"]')?.getAttribute("href")).toBe(
        "/tr/account/items?item=draft-123&lot=clock",
      );
      expect(rpc).toHaveBeenCalledWith("has_pilot_scope", { required_scope: "review_catalog" });
      expect(rpc).toHaveBeenCalledWith("has_pilot_scope", { required_scope: "review_sellers" });
    } finally {
      window.close();
    }
  });

  it("keeps the admin chrome compact", async () => {
    readVerifiedSession.mockResolvedValue({ email: "staff@example.com", userId: "staff" });
    route.pathname = "/en/admin/item-review";
    const layout = await AdminLayout({ children: "Review", params });
    const { window } = new JSDOM(renderToStaticMarkup(layout));
    try {
      const { document } = window;
      expect(document.querySelector('[data-shell="admin"] main')?.textContent).toBe("Review");
      expect(document.querySelector('header [aria-label="My account"]')).not.toBeNull();
      expect(document.querySelector('header [aria-label="Marketplace navigation"]')).toBeNull();
      expect(document.querySelector("footer")).toBeNull();
    } finally {
      window.close();
    }
  });

  it.each([
    ["en", "Show password"],
    ["tr", "Şifreyi göster"],
  ])("keeps the %s password icon decorative and names its button", async (locale, label) => {
    const page = await SignInPage({
      params: Promise.resolve({ locale }),
      searchParams: Promise.resolve({}),
    });
    const { window } = new JSDOM(renderToStaticMarkup(page));
    try {
      const { document } = window;
      const toggle = document.querySelector(`button[aria-label="${label}"]`);
      const icon = toggle?.querySelector("svg");
      expect(toggle?.getAttribute("type")).toBe("button");
      expect(icon?.getAttribute("aria-hidden")).toBe("true");
      expect(icon?.getAttribute("focusable")).toBe("false");
      expect(icon?.getAttribute("stroke")).toBe("currentColor");
      expect(icon?.getAttribute("stroke-width")).toBe("2");
      expect(icon?.classList.contains("size-4")).toBe(true);
    } finally {
      window.close();
    }
  });

  it("renders a compact header above the login form and preserves the selected lot", async () => {
    route.pathname = "/en/sign-in";
    route.search = "lot=vintage-clock";
    const page = await SignInPage({
      params,
      searchParams: Promise.resolve({ lot: "vintage-clock" }),
    });
    const shell = await SignInLayout({ children: page, params });
    const { window } = new JSDOM(renderToStaticMarkup(shell));
    try {
      const { document } = window;
      const header = document.querySelector('[data-shell="auth"] > header');
      expect(header).not.toBeNull();
      expect(header.querySelector('a[href="/en?lot=vintage-clock"]')).not.toBeNull();
      expect(header.querySelector('nav a[href="/tr/sign-in?lot=vintage-clock"]')).not.toBeNull();
      expect(header.querySelector('a[href="#main-content"]')?.textContent).toBe("Skip to content");
      expect(document.querySelector("main#main-content")?.getAttribute("tabindex")).toBe("-1");
      expect(document.querySelector("main form")).not.toBeNull();
      expect(document.querySelector("footer")).toBeNull();
    } finally {
      window.close();
    }
  });
});
