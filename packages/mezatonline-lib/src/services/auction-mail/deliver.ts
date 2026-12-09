export type MailRecipient = {
  email: string;
  id: string;
  locale: "en" | "tr";
};

export type AuctionMailEvent =
  | {
      bidderId: string;
      eventKey: string;
      previousBidderId: string | null;
      slug: string;
      title: string;
      type: "bid_placed";
    }
  | {
      eventKey: string;
      slug: string;
      sold: boolean;
      title: string;
      type: "auction_closed";
      winnerId: string | null;
    }
  | {
      eventKey: string;
      recipientId: string;
      slug: string;
      status: string;
      title: string;
      type: "order_updated";
    };

export type OutboxMailRow = {
  bidderId?: string | null;
  eventKey: string;
  eventType: "auction_closed" | "bid_placed" | "order_updated";
  previousBidderId?: string | null;
  recipientId?: string | null;
  slug: string;
  sold?: boolean | null;
  status?: string | null;
  title: string;
  winnerId?: string | null;
};

export function eventsFromOutbox(rows: OutboxMailRow[]): AuctionMailEvent[] {
  return rows.flatMap((row): AuctionMailEvent[] => {
    if (row.eventType === "bid_placed" && row.bidderId) {
      return [
        {
          bidderId: row.bidderId,
          eventKey: row.eventKey,
          previousBidderId: row.previousBidderId ?? null,
          slug: row.slug,
          title: row.title,
          type: "bid_placed",
        },
      ];
    }
    if (row.eventType === "auction_closed") {
      return [
        {
          eventKey: row.eventKey,
          slug: row.slug,
          sold: Boolean(row.sold),
          title: row.title,
          type: "auction_closed",
          winnerId: row.winnerId ?? null,
        },
      ];
    }
    if (row.eventType === "order_updated" && row.recipientId && row.status) {
      return [
        {
          eventKey: row.eventKey,
          recipientId: row.recipientId,
          slug: row.slug,
          status: row.status,
          title: row.title,
          type: "order_updated",
        },
      ];
    }
    return [];
  });
}

export type AuctionMail = {
  href: string;
  key: string;
  subject: string;
  text: string;
  to: string;
};

export type MailDeliveryLog = {
  failures: { error: string; key: string }[];
  sent: string[];
};

const subjects = {
  auction_won: { en: "You won the auction", tr: "Müzayedeyi kazandınız" },
  order_updated: { en: "Order update", tr: "Sipariş güncellemesi" },
  outbid: { en: "You were outbid", tr: "Teklifiniz aşıldı" },
} as const;

function pathFor(event: AuctionMailEvent, locale: MailRecipient["locale"]) {
  const page = event.type === "bid_placed" ? "auctions" : "account/orders";
  return `/${locale}/${page}/${event.slug}`;
}

function deliveryFor(event: AuctionMailEvent, people: MailRecipient[]): AuctionMail | null {
  const recipientId =
    event.type === "bid_placed"
      ? event.previousBidderId
      : event.type === "auction_closed"
        ? event.sold
          ? event.winnerId
          : null
        : event.recipientId;
  if (!recipientId || (event.type === "bid_placed" && recipientId === event.bidderId)) return null;
  const person = people.find((candidate) => candidate.id === recipientId);
  if (!person) return null;
  const kind =
    event.type === "bid_placed"
      ? "outbid"
      : event.type === "auction_closed"
        ? "auction_won"
        : "order_updated";
  const href = pathFor(event, person.locale);
  const subject = subjects[kind][person.locale];
  return {
    href,
    key: `${kind}:${event.eventKey}:${person.id}`,
    subject,
    text: `${subject}\n${event.title}\n${href}`,
    to: person.email,
  };
}

export async function deliverAuctionMail(
  events: AuctionMailEvent[],
  people: MailRecipient[],
  send: (message: AuctionMail) => Promise<void> | void,
  previous: MailDeliveryLog = { failures: [], sent: [] },
): Promise<MailDeliveryLog> {
  const sent = new Set(previous.sent);
  const failures = new Map(previous.failures.map((failure) => [failure.key, failure.error]));

  for (const event of events) {
    const message = deliveryFor(event, people);
    if (!message || sent.has(message.key)) continue;
    try {
      await send(message);
      sent.add(message.key);
      failures.delete(message.key);
    } catch (error) {
      failures.set(message.key, error instanceof Error ? error.message : "delivery_failed");
    }
  }

  return {
    failures: [...failures].map(([key, error]) => ({ error, key })),
    sent: [...sent],
  };
}
