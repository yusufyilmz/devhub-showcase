import { describe, expect, it } from "vitest";

import { type BidderActivity, bidderNotices } from "./bidder-activity";

const lot = { slug: "mantel-clock", title: "Mantel clock" };

describe("bidder activity notices", () => {
  it("notifies only the previous leader after a valid bid", () => {
    const accepted = (
      eventKey: string,
      bidderId: string,
      previousLeaderId: string | null,
    ): Extract<BidderActivity, { type: "bid" }> => ({
      accepted: true,
      bidderId,
      eventKey,
      kind: "auction_bid",
      previousLeaderId,
      ...lot,
      type: "bid",
    });

    const notices = bidderNotices(
      [
        accepted("bid-a", "alice", null),
        accepted("bid-b", "bob", "alice"),
        { ...accepted("bid-c", "cara", "bob"), accepted: false },
        accepted("bid-b", "bob", "alice"),
        accepted("bid-bob", "bob", "bob"),
      ],
      { locale: "en", recipientId: "alice" },
    );

    expect(notices.map((notice) => notice.key)).toEqual(["outbid:bid-b:alice"]);
    expect(notices[0]).toMatchObject({
      category: "urgent",
      href: "/en/auctions/mantel-clock",
      recipientId: "alice",
      text: "You were outbid on Mantel clock.",
    });
    expect(notices[0]?.text).not.toMatch(/bob|amount|\$|TL/i);

    expect(
      bidderNotices([accepted("bid-b", "bob", "alice")], {
        locale: "en",
        recipientId: "bob",
      }),
    ).toEqual([]);
    expect(
      bidderNotices([accepted("bid-b", "bob", "alice")], {
        locale: "en",
        recipientId: "alice",
        seenKeys: ["outbid:bid-b:alice"],
      }),
    ).toEqual([]);
  });

  it("keeps a counteroffer separate from an auction bid", () => {
    const notices = bidderNotices(
      [
        {
          accepted: true,
          eventKey: "counter-1",
          kind: "counteroffer",
          recipientId: "alice",
          ...lot,
          type: "offer_response",
        },
      ],
      { locale: "tr", recipientId: "alice" },
    );

    expect(notices[0]).toMatchObject({
      category: "urgent",
      href: "/tr/auctions/mantel-clock",
      key: "counteroffer:counter-1:alice",
      text: "Mantel clock için yeni bir karşı teklif var.",
    });
  });

  it("states reserve, cancellation and payment without calling the lot sold", () => {
    const events: BidderActivity[] = [
      {
        eventKey: "close-reserve",
        outcome: "reserve_not_met",
        participants: ["alice", "bob"],
        verified: true,
        ...lot,
        type: "settlement",
      },
      {
        eventKey: "close-cancel",
        outcome: "cancelled",
        participants: ["alice"],
        verified: true,
        ...lot,
        type: "settlement",
      },
      {
        eventKey: "pay-due",
        phase: "due",
        recipientId: "alice",
        ...lot,
        type: "payment",
      },
      {
        eventKey: "pay-done",
        phase: "complete",
        recipientId: "alice",
        ...lot,
        type: "payment",
      },
      {
        eventKey: "unverified",
        outcome: "won",
        participants: ["alice"],
        verified: false,
        ...lot,
        type: "settlement",
      },
    ];

    const notices = bidderNotices(events, { locale: "en", recipientId: "alice" });
    expect(notices.map((notice) => notice.text)).toEqual([
      "The reserve was not met for Mantel clock.",
      "The auction for Mantel clock was cancelled.",
      "Payment is due for Mantel clock.",
      "Payment for Mantel clock is complete.",
    ]);
    expect(notices.every((notice) => !/sold|won/i.test(notice.text))).toBe(true);
    expect(notices[2]).toMatchObject({
      category: "urgent",
      href: "/en/account/orders/mantel-clock",
    });
    expect(notices[3]).toMatchObject({ category: "informational" });
  });

  it("tells the verified winner and the other bidder different outcomes", () => {
    const settlement: BidderActivity = {
      eventKey: "close-1",
      loserIds: ["alice"],
      outcome: "won",
      verified: true,
      winnerId: "bob",
      ...lot,
      type: "settlement",
    };

    expect(bidderNotices([settlement], { locale: "en", recipientId: "bob" })[0]).toMatchObject({
      category: "urgent",
      href: "/en/account/orders/mantel-clock",
      text: "You won Mantel clock.",
    });
    expect(bidderNotices([settlement], { locale: "en", recipientId: "alice" })[0]).toMatchObject({
      category: "informational",
      href: "/en/auctions/mantel-clock",
      text: "You did not win Mantel clock.",
    });
    expect(bidderNotices([settlement], { locale: "en", recipientId: "cara" })).toEqual([]);
  });
});
