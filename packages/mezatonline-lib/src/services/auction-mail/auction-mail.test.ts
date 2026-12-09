import { describe, expect, it } from "vitest";

import {
  type AuctionMailEvent,
  deliverAuctionMail,
  eventsFromOutbox,
  type MailRecipient,
  type OutboxMailRow,
} from "./deliver";

const winner: MailRecipient = {
  email: "winner@example.test",
  id: "winner",
  locale: "en",
};
const previous: MailRecipient = {
  email: "previous@example.test",
  id: "previous",
  locale: "tr",
};
const seller: MailRecipient = {
  email: "seller@example.test",
  id: "seller",
  locale: "en",
};

const people = [winner, previous, seller];

describe("auction mail delivery", () => {
  it("sends one localized message to the right person and keeps the permitted link", async () => {
    const sent: string[] = [];
    const events: AuctionMailEvent[] = [
      {
        bidderId: winner.id,
        eventKey: "bid-1",
        previousBidderId: previous.id,
        slug: "mantel-clock",
        title: "Mantel clock",
        type: "bid_placed",
      },
      {
        eventKey: "lot-1",
        slug: "mantel-clock",
        sold: true,
        title: "Mantel clock",
        type: "auction_closed",
        winnerId: winner.id,
      },
      {
        eventKey: "order-1",
        recipientId: seller.id,
        slug: "mantel-clock",
        status: "shipped",
        title: "Mantel clock",
        type: "order_updated",
      },
    ];

    const log = await deliverAuctionMail(events, people, async (message) => {
      sent.push(`${message.to}|${message.subject}|${message.href}`);
    });

    expect(sent).toEqual([
      "previous@example.test|Teklifiniz aşıldı|/tr/auctions/mantel-clock",
      "winner@example.test|You won the auction|/en/account/orders/mantel-clock",
      "seller@example.test|Order update|/en/account/orders/mantel-clock",
    ]);
    expect(log.failures).toEqual([]);
  });

  it("retries a failed delivery once and does not send a completed event again", async () => {
    let attempts = 0;
    const send = async () => {
      attempts += 1;
      if (attempts === 1) throw new Error("mailbox unavailable");
    };
    const event: AuctionMailEvent = {
      eventKey: "lot-1",
      slug: "mantel-clock",
      sold: true,
      title: "Mantel clock",
      type: "auction_closed",
      winnerId: winner.id,
    };

    const first = await deliverAuctionMail([event], people, send);
    expect(first.sent).toEqual([]);
    expect(first.failures).toEqual([
      { error: "mailbox unavailable", key: "auction_won:lot-1:winner" },
    ]);

    const second = await deliverAuctionMail([event], people, send, first);
    expect(second.sent).toEqual(["auction_won:lot-1:winner"]);
    expect(attempts).toBe(2);

    const third = await deliverAuctionMail([event], people, send, second);
    expect(third.sent).toEqual(["auction_won:lot-1:winner"]);
    expect(attempts).toBe(2);
  });

  it("skips an unsold close and a bid that has no previous bidder", async () => {
    const sent: string[] = [];
    await deliverAuctionMail(
      [
        {
          bidderId: winner.id,
          eventKey: "bid-1",
          previousBidderId: null,
          slug: "mantel-clock",
          title: "Mantel clock",
          type: "bid_placed",
        },
        {
          eventKey: "lot-1",
          slug: "mantel-clock",
          sold: false,
          title: "Mantel clock",
          type: "auction_closed",
          winnerId: null,
        },
      ],
      people,
      async (message) => {
        sent.push(message.to);
      },
    );
    expect(sent).toEqual([]);
  });

  it("turns pending outbox rows into one mail event per recipient", () => {
    const rows: OutboxMailRow[] = [
      {
        bidderId: "winner",
        eventKey: "bid-1",
        eventType: "bid_placed",
        previousBidderId: "previous",
        slug: "mantel-clock",
        title: "Mantel clock",
      },
      {
        eventKey: "lot-1",
        eventType: "auction_closed",
        slug: "mantel-clock",
        sold: true,
        title: "Mantel clock",
        winnerId: "winner",
      },
      {
        eventKey: "order-1",
        eventType: "order_updated",
        recipientId: "seller",
        slug: "mantel-clock",
        status: "shipped",
        title: "Mantel clock",
      },
    ];

    expect(eventsFromOutbox(rows)).toEqual([
      {
        bidderId: "winner",
        eventKey: "bid-1",
        previousBidderId: "previous",
        slug: "mantel-clock",
        title: "Mantel clock",
        type: "bid_placed",
      },
      {
        eventKey: "lot-1",
        slug: "mantel-clock",
        sold: true,
        title: "Mantel clock",
        type: "auction_closed",
        winnerId: "winner",
      },
      {
        eventKey: "order-1",
        recipientId: "seller",
        slug: "mantel-clock",
        status: "shipped",
        title: "Mantel clock",
        type: "order_updated",
      },
    ]);
  });
});
