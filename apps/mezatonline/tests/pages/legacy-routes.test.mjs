/** biome-ignore-all lint/suspicious/noMisplacedAssertion: test code */
import { describe, expect, it, vi } from "vitest";

import CatalogRoute from "../../app/[locale]/(marketplace)/catalog/page";
import HomePage from "../../app/[locale]/(marketplace)/page";
import SellerApplicationRoute from "../../app/[locale]/(marketplace)/seller-application/page";
import SellerItemsRoute from "../../app/[locale]/(marketplace)/seller-items/page";
import StoreRoute from "../../app/[locale]/(marketplace)/stores/[slug]/page";

const { resolveMemberStoreAlias, supabaseServer } = vi.hoisted(() => ({
  resolveMemberStoreAlias: vi.fn(),
  supabaseServer: vi.fn(),
}));

vi.mock("@shared/mezatonline-lib/repositories/profiles", () => ({ resolveMemberStoreAlias }));
vi.mock("@shared/mezatonline-lib/db/server", () => ({ supabaseServer }));

function destination(error) {
  const digest = error?.digest;
  expect(typeof digest).toBe("string");
  const [code, , target] = digest.split(";");
  expect(code).toBe("NEXT_REDIRECT");
  return target;
}

async function redirectTarget(render) {
  try {
    await render();
  } catch (error) {
    return destination(error);
  }
  throw new Error("Expected a redirect");
}

describe("legacy route aliases", () => {
  it("sends the catalog to the approved auction feed and keeps the query", async () => {
    await expect(
      redirectTarget(() =>
        CatalogRoute({
          params: Promise.resolve({ locale: "tr" }),
          searchParams: Promise.resolve({ category: "electronics", lot: "clock", q: "phone" }),
        }),
      ),
    ).resolves.toBe("/tr/auctions?category=electronics&lot=clock&q=phone");
  });

  it("sends a legacy lot link to the auction page and rejects an invalid slug", async () => {
    await expect(
      redirectTarget(() =>
        HomePage({
          params: Promise.resolve({ locale: "en" }),
          searchParams: Promise.resolve({ lot: "restored-phone", save: "failed" }),
        }),
      ),
    ).resolves.toBe("/en/auctions/restored-phone?save=failed");
    await expect(
      HomePage({
        params: Promise.resolve({ locale: "en" }),
        searchParams: Promise.resolve({ lot: "Not A Slug" }),
      }),
    ).rejects.toMatchObject({ digest: expect.stringContaining("404") });
  });

  it("keeps repeated seller listing parameters", async () => {
    await expect(
      redirectTarget(() =>
        SellerItemsRoute({
          params: Promise.resolve({ locale: "en" }),
          searchParams: Promise.resolve({ item: ["draft-1", "draft-2"], lot: "clock" }),
        }),
      ),
    ).resolves.toBe("/en/account/items?item=draft-1&item=draft-2&lot=clock");
  });

  it("resolves a store alias and rejects an invalid slug", async () => {
    supabaseServer.mockResolvedValue({ role: "anon" });
    resolveMemberStoreAlias.mockResolvedValue({ data: "pilot_seller", error: null });
    await expect(
      redirectTarget(() =>
        StoreRoute({
          params: Promise.resolve({ locale: "tr", slug: "old-store" }),
          searchParams: Promise.resolve({ lot: "clock" }),
        }),
      ),
    ).resolves.toBe("/tr/pilot_seller?lot=clock");
    await expect(
      StoreRoute({
        params: Promise.resolve({ locale: "en", slug: "Bad Slug" }),
        searchParams: Promise.resolve({}),
      }),
    ).rejects.toMatchObject({ digest: expect.stringContaining("404") });
  });

  it("sends the old seller application address to business verification", async () => {
    await expect(
      redirectTarget(() =>
        SellerApplicationRoute({
          params: Promise.resolve({ locale: "en" }),
          searchParams: Promise.resolve({ lot: "clock" }),
        }),
      ),
    ).resolves.toBe("/en/account/business-verification?lot=clock");
  });
});
