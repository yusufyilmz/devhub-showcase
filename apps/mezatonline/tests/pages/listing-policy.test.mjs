import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it, vi } from "vitest";

import { JSDOM } from "jsdom";

import { getMessages } from "@mezatonline/i18n";

import { SellerApplicationPage as VerificationView } from "@/app/views/seller-application/seller-application-page";

import SellerApplicationPage from "../../app/[locale]/(marketplace)/account/business-verification/page";
import ListingPolicyPage from "../../app/[locale]/(marketplace)/listing-policy/page";

vi.mock("@/app/auth/session", () => ({
  readVerifiedSession: vi.fn().mockResolvedValue({ client: {}, userId: "test-seller" }),
}));
vi.mock("@shared/mezatonline-lib/repositories/seller-applications", () => ({
  readSellerApplication: vi.fn().mockResolvedValue({ data: null, error: null }),
  submitSellerApplication: vi.fn(),
}));

describe("pilot listing policy", () => {
  it("shows the policy in the seller's locale and preserves the selected lot", async () => {
    const page = await SellerApplicationPage({
      params: Promise.resolve({ locale: "tr" }),
      searchParams: Promise.resolve({ lot: "vintage-clock" }),
    });
    expect(renderToStaticMarkup(page)).toContain('href="/tr/listing-policy?lot=vintage-clock"');
  });

  it.each([
    [
      "en",
      "Potentially protected cultural property",
      "Documentation required",
      "Excluded from the pilot",
      "Phones",
      "Standard review",
    ],
    [
      "tr",
      "Koruma kapsamında olabilecek kültür varlıkları",
      "Belge gerekli",
      "Pilot kapsamı dışında",
      "Telefonlar",
      "Standart inceleme",
    ],
  ])(
    "labels document review and exclusions in %s",
    async (locale, category, documents, excluded, electronics, standard) => {
      const page = await ListingPolicyPage({
        params: Promise.resolve({ locale }),
        searchParams: Promise.resolve({}),
      });
      const { window } = new JSDOM(renderToStaticMarkup(page));
      try {
        const rows = Array.from(
          window.document.querySelectorAll('[data-slot="page-content"] dl > div'),
        );
        const reviewTracks = new Map(
          rows.map((row) => [
            row.querySelector("dt")?.textContent,
            row.querySelector("dd")?.textContent,
          ]),
        );
        expect(reviewTracks.get(category)).toBe(documents);
        expect([...reviewTracks.values()]).toContain(excluded);
        expect(reviewTracks.get(electronics)).toBe(standard);
      } finally {
        window.close();
      }
    },
  );

  it("keeps business verification optional and separate from an earned reputation badge", () => {
    const html = renderToStaticMarkup(
      VerificationView({
        application: {
          business_name: "Pilot Trade",
          city: "Istanbul",
          display_name: "Pilot",
          seller_type: "business",
          status: "verified",
        },
        applyToSell: async () => ({ error: "" }),
        error: null,
        locale: "en",
        lot: "clock",
        messages: getMessages("en"),
      }),
    );
    expect(html).toContain("This form does not grant or remove them.");
    expect(html).toContain("does not collect identity documents");
    expect(html).toContain("Business record accepted");
    expect(html).toContain("not an earned reputation badge");
    expect(html).not.toContain("Verified seller");
  });
});
