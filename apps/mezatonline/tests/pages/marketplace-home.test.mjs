import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it, vi } from "vitest";

import { JSDOM } from "jsdom";

import MarketplaceLayout from "../../app/[locale]/(marketplace)/layout";
import Page from "../../app/[locale]/(marketplace)/page";

vi.mock("@/app/auth/session", () => ({ readVerifiedSession: async () => null }));

const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock("@shared/mezatonline-lib/db/server", () => ({
  supabaseServer: async () => ({ auth: { getClaims: async () => ({ data: null }) }, rpc }),
}));

async function renderHome(locale, data) {
  rpc.mockImplementation(async (name) => ({
    data: name === "discover_approved_auctions" ? data : null,
    error: null,
  }));
  const element = await Page({
    params: Promise.resolve({ locale }),
    searchParams: Promise.resolve({}),
  });
  const shell = await MarketplaceLayout({ children: element, params: Promise.resolve({ locale }) });
  return new JSDOM(renderToStaticMarkup(shell)).window;
}

describe("marketplace home", () => {
  it.each([
    ["tr", "Nadir parçalar. Gerçek teklifler."],
    ["en", "Rare finds. Real bids."],
  ])("renders the localized %s home and all parent category links", async (locale, heading) => {
    const window = await renderHome(locale, []);
    try {
      const { document } = window;
      expect(document.querySelector("main h1")?.textContent).toBe(heading);
      expect(document.querySelector("main h1")?.classList.contains("font-display")).toBe(true);
      expect(
        document.querySelector('header a[href="#main-content"]')?.classList.contains("sr-only"),
      ).toBe(true);
      expect(
        [
          ...document.querySelectorAll(
            'main nav[aria-label="Browse by category"] a, main nav[aria-label="Kategoriye göre keşfet"] a',
          ),
        ].map((link) => link.getAttribute("href")),
      ).toEqual([
        `/${locale}/auctions`,
        `/${locale}/auctions?category=antiques-and-collectibles`,
        `/${locale}/auctions?category=clothing-and-accessories`,
        `/${locale}/auctions?category=electronics`,
        `/${locale}/auctions?category=home-and-living`,
      ]);
      const featured = document.querySelector("#featured-auctions");
      const pilotFeatures = document.querySelector("#pilot-features");
      expect(document.querySelector("#categories")).toBeNull();
      expect(document.querySelector("[data-home-sections] nav")).not.toBeNull();
      expect(featured?.nextElementSibling).toBe(pilotFeatures);
      expect(document.querySelector("#marketplace-stats")).toBeNull();
      const heroImage = document.querySelector("[data-home-sections] img");
      expect(heroImage?.getAttribute("alt")).toBe("");
      expect(heroImage?.getAttribute("src") ?? "").toMatch(/antique-warm-light-bg/);
      expect(document.body.textContent).not.toContain("Verified buyers");
      expect(document.querySelector('header nav a[href="/tr"]')).not.toBeNull();
    } finally {
      window.close();
    }
  });

  it("links featured auctions using the approved auction feed results", async () => {
    const window = await renderHome("en", [
      {
        auction_status: "open",
        category: "phones",
        ends_at: "2026-12-01T12:00:00Z",
        price_kurus: 25000,
        seller_name: "Pilot seller",
        slug: "featured-phone",
        title: "Featured phone",
      },
    ]);
    try {
      expect(rpc).toHaveBeenLastCalledWith(
        "discover_approved_auctions",
        expect.objectContaining({ auction_filter: "open" }),
      );
      const card = window.document.querySelector("main #featured-lot-featured-phone");
      expect(card?.querySelector("h3")?.textContent).toBe("Featured phone");
      expect(card?.textContent).toContain("Pilot seller");
      expect(card?.querySelector("time")?.getAttribute("datetime")).toBe("2026-12-01T12:00:00Z");
      const lotLink = window.document.querySelector(
        'main a[aria-label="Featured phone"][href="/en/auctions/featured-phone"]',
      );
      expect(lotLink).not.toBeNull();
    } finally {
      window.close();
    }
  });
});
