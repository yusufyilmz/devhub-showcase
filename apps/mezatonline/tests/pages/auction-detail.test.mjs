import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it, vi } from "vitest";

import { JSDOM } from "jsdom";

import Page from "../../app/[locale]/(marketplace)/auctions/[slug]/page";

const { rpc, getClaims } = vi.hoisted(() => ({ getClaims: vi.fn(), rpc: vi.fn() }));
vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal()),
  useRouter: () => ({ refresh: vi.fn() }),
}));
vi.mock("@shared/mezatonline-lib/repositories/marketplace-saves", () => ({
  readAuctionSaveState: async () => ({ data: null, error: null }),
  readAuctionWatchState: async () => ({ data: null, error: null }),
  readMarketplaceEngagement: async () => ({ data: { total: 2 }, error: null }),
}));
vi.mock("@shared/mezatonline-lib/repositories/seller-reputation", () => ({
  readSellerReputation: async () => ({ data: null }),
}));
vi.mock("@shared/mezatonline-lib/db/server", () => ({
  supabaseServer: async () => ({ auth: { getClaims }, rpc }),
}));

const lot = {
  bidCount: 0,
  bids: [],
  buyNowKurus: 40000,
  description: "A restored handset.",
  endsAt: "2026-11-23T11:00:00Z",
  id: "phone-id",
  minimumKurus: 25000,
  openingKurus: 25000,
  serverTime: "2026-11-23T10:00:00Z",
  startsAt: "2026-11-23T09:00:00Z",
  state: "open",
  title: "Restored phone",
};

async function renderDetail(data, { buyer, error = null, slug = "restored-phone" } = {}) {
  getClaims.mockResolvedValue({ data: buyer ? { claims: { sub: "buyer-id" } } : null });
  rpc.mockResolvedValue({ data, error });
  const element = await Page({
    params: Promise.resolve({ locale: "en", slug }),
    searchParams: Promise.resolve({}),
  });
  return new JSDOM(renderToStaticMarkup(element));
}

describe("auction detail", () => {
  it("uses the published listing detail for the category trail and seller", async () => {
    const { window } = await renderDetail({
      ...lot,
      listing: { category: "phones", sellerName: "Pilot seller" },
    });
    try {
      const { document } = window;
      expect(rpc).toHaveBeenCalledWith("read_auction", { lot_slug: "restored-phone" });
      const trail = document.querySelector('[data-slot="page-content"] [data-slot="breadcrumb"]');
      expect(trail).toBeTruthy();
      expect(
        [...trail.querySelectorAll("a")].map((link) => [
          link.textContent,
          link.getAttribute("href"),
        ]),
      ).toEqual([
        ["Browse auctions", "/en/auctions"],
        ["Electronics", "/en/auctions?category=electronics"],
        ["Phones", "/en/auctions?category=electronics&subcategory=phones"],
      ]);
      expect(trail.querySelector('[aria-current="page"]').textContent).toBe("Restored phone");
      expect(document.querySelector('[data-slot="page-content"]').textContent).toContain(
        "Pilot seller",
      );
      expect(document.querySelector('[data-slot="page-content"]').textContent).toContain(
        "No bids yet.",
      );
      expect(document.querySelector('[data-slot="page-content"]').textContent).toContain(
        "Likes: 2",
      );
      expect(
        document.querySelector(
          '[data-slot="page-content"] a[href="/en/sign-in?lot=restored-phone"]',
        ),
      ).toBeTruthy();
    } finally {
      window.close();
    }
  });

  it.each(["scheduled", "open", "closing", "sold", "unsold"])(
    "renders the %s state and only shows bidding controls for an open auction",
    async (state) => {
      const { window } = await renderDetail(
        {
          ...lot,
          bidCount: 1,
          bids: [{ amountKurus: 25000, placedAt: lot.serverTime }],
          state,
        },
        { buyer: true },
      );
      try {
        const { document } = window;
        expect(
          document.querySelector(`[data-slot="page-content"] [data-state="${state}"]`),
        ).toBeTruthy();
        expect(document.querySelector('[data-slot="page-content"] input[id="bid"]') !== null).toBe(
          state === "open",
        );
        expect(
          document
            .querySelector('[data-slot="page-content"] section ol time')
            .getAttribute("datetime"),
        ).toBe(lot.serverTime);
      } finally {
        window.close();
      }
    },
  );

  it("displays a localized load error without exposing database diagnostics", async () => {
    const { window } = await renderDetail(null, { error: { message: "internal diagnostic" } });
    try {
      const { document } = window;
      expect(document.querySelector('[data-slot="page-content"] [role="alert"]')?.textContent).toBe(
        "The auction could not be loaded.",
      );
      expect(document.querySelector('[data-slot="page-content"]').textContent).not.toContain(
        "internal diagnostic",
      );
    } finally {
      window.close();
    }
  });
});

describe("auction checkout navigation", () => {
  it("offers the authenticated winner a link to their order", async () => {
    const { window } = await renderDetail(
      { ...lot, order: { amountKurus: 25000, reason: "bid" }, state: "sold" },
      { buyer: true },
    );
    try {
      expect(
        window.document.querySelector('a[href="/en/account/orders/restored-phone"]'),
      ).toBeTruthy();
    } finally {
      window.close();
    }
  });
});
