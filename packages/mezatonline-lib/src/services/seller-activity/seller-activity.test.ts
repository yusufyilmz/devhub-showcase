import { describe, expect, it } from "vitest";

import { type SellerActivity, sellerNotices } from "./seller-activity";

const owner = "owner";
const other = "other-seller";

describe("seller activity notices", () => {
  it("sends one offer notice and ignores a repeat or a failed attempt", () => {
    const offer: SellerActivity = {
      actorPublic: false,
      eventKey: "offer-1",
      failed: false,
      itemTitle: "Mantel clock",
      ownerId: owner,
      slug: "mantel-clock",
      type: "offer",
    };

    const first = sellerNotices([offer, offer, { ...offer, eventKey: "offer-2", failed: true }], {
      locale: "en",
      ownerId: owner,
    });

    expect(first.map((notice) => notice.key)).toEqual(["offer:offer-1"]);
    expect(first[0]?.text).toBe("You have a new offer on Mantel clock.");
    expect(first[0]?.text).not.toContain("buyer");
    expect(first[0]?.href).toBe("/en/account/auctions");

    const again = sellerNotices([offer], {
      locale: "en",
      ownerId: owner,
      seenKeys: ["offer:offer-1"],
    });
    expect(again).toEqual([]);
  });

  it("turns a like burst into one digest and drops self-likes and unlikes", () => {
    const like = (actorId: string, liked: boolean, eventKey: string): SellerActivity => ({
      actorId,
      day: "2026-11-30",
      eventKey,
      itemId: "item-1",
      itemTitle: "Mantel clock",
      liked,
      ownerId: owner,
      type: "like",
    });
    const notices = sellerNotices(
      [
        like(owner, true, "self"),
        like("a", true, "a"),
        like("b", true, "b"),
        like("c", true, "c"),
        like("b", false, "b-off"),
        like("a", true, "a-again"),
      ],
      { locale: "tr", ownerId: owner },
    );

    expect(notices).toEqual([
      {
        href: "/tr/account/items",
        key: "likes:item-1:2026-11-30",
        ownerId: owner,
        text: "2 kişi ürününüzü beğendi.",
        title: "Mantel clock",
      },
    ]);
  });

  it("keeps another seller's events private and names a public actor only", () => {
    const notices = sellerNotices(
      [
        {
          actorId: "buyer",
          actorPublic: true,
          eventKey: "public-offer",
          failed: false,
          itemTitle: "Vase",
          ownerId: owner,
          slug: "vase",
          type: "offer",
        },
        {
          actorPublic: false,
          eventKey: "hidden",
          failed: false,
          itemTitle: "Other vase",
          ownerId: other,
          slug: "other-vase",
          type: "offer",
        },
      ],
      { locale: "en", ownerId: owner },
    );

    expect(notices).toHaveLength(1);
    expect(notices[0]?.text).toBe("buyer made an offer on Vase.");
    expect(notices[0]?.ownerId).toBe(owner);
  });

  it("distinguishes an ended auction, a pending payment and a confirmed purchase", () => {
    const notices = sellerNotices(
      [
        {
          eventKey: "end",
          itemTitle: "Clock",
          ownerId: owner,
          phase: "ended",
          slug: "clock",
          type: "auction",
        },
        {
          eventKey: "pay",
          itemTitle: "Clock",
          ownerId: owner,
          phase: "pending_payment",
          slug: "clock",
          type: "sale",
        },
        {
          eventKey: "done",
          itemTitle: "Clock",
          ownerId: owner,
          phase: "completed",
          slug: "clock",
          type: "sale",
        },
        {
          eventKey: "cancel",
          itemTitle: "Clock",
          ownerId: owner,
          phase: "cancelled",
          slug: "clock",
          type: "sale",
        },
      ],
      { locale: "en", ownerId: owner },
    );

    expect(notices.map((notice) => notice.text)).toEqual([
      "Your auction for Clock ended.",
      "A sale of Clock is pending payment.",
      "The purchase of Clock is confirmed.",
    ]);
    expect(notices[0]?.href).toBe("/en/auctions/clock");
    expect(notices[1]?.href).toBe("/en/account/orders/clock");
    expect(notices[2]?.href).toBe("/en/account/orders/clock");
    expect(notices.some((notice) => /sold/i.test(notice.text))).toBe(false);
  });

  it("links moderation to the owner's inventory in Turkish", () => {
    const notices = sellerNotices(
      [
        {
          decision: "changes_requested",
          eventKey: "review-1",
          failed: false,
          itemTitle: "Saat",
          ownerId: owner,
          type: "moderation",
        },
      ],
      { locale: "tr", ownerId: owner },
    );

    expect(notices[0]).toMatchObject({
      href: "/tr/account/items",
      text: "Saat için değişiklik istendi.",
    });
  });
});
