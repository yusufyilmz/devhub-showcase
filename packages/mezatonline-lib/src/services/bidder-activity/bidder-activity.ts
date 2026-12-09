export type BidderLocale = "en" | "tr";

type Lot = { slug: string; title: string };

export type BidderActivity =
  | (Lot & {
      accepted: boolean;
      bidderId: string;
      eventKey: string;
      kind: "auction_bid";
      previousLeaderId: string | null;
      type: "bid";
    })
  | (Lot & {
      accepted: boolean;
      eventKey: string;
      kind: "counteroffer" | "direct";
      recipientId: string;
      type: "offer_response";
    })
  | (Lot & {
      eventKey: string;
      loserIds?: string[];
      outcome: "cancelled" | "reserve_not_met" | "won";
      participants?: string[];
      type: "settlement";
      verified: boolean;
      winnerId?: string;
    })
  | (Lot & {
      eventKey: string;
      phase: "complete" | "due";
      recipientId: string;
      type: "payment";
    });

export type BidderNotice = {
  category: "informational" | "urgent";
  href: string;
  key: string;
  recipientId: string;
  text: string;
};

export function bidderNotices(
  events: BidderActivity[],
  options: { locale: BidderLocale; recipientId: string; seenKeys?: string[] },
): BidderNotice[] {
  const seen = new Set(options.seenKeys ?? []);
  const notices: BidderNotice[] = [];
  for (const event of events) {
    for (const notice of noticesFor(event, options.locale)) {
      if (notice.recipientId !== options.recipientId || seen.has(notice.key)) continue;
      seen.add(notice.key);
      notices.push(notice);
    }
  }
  return notices;
}

function noticesFor(event: BidderActivity, locale: BidderLocale): BidderNotice[] {
  if (event.type === "bid") return bidNotices(event, locale);
  if (event.type === "offer_response") return offerNotices(event, locale);
  if (event.type === "payment") return paymentNotices(event, locale);
  return settlementNotices(event, locale);
}

function bidNotices(
  event: Extract<BidderActivity, { type: "bid" }>,
  locale: BidderLocale,
): BidderNotice[] {
  const leader = event.previousLeaderId;
  if (!event.accepted || !leader || leader === event.bidderId) return [];
  return [
    notice({
      category: "urgent",
      href: lotPath(locale, event.slug),
      key: `outbid:${event.eventKey}:${leader}`,
      recipientId: leader,
      text:
        locale === "tr"
          ? `${event.title} için teklifiniz aşıldı.`
          : `You were outbid on ${event.title}.`,
    }),
  ];
}

function offerNotices(
  event: Extract<BidderActivity, { type: "offer_response" }>,
  locale: BidderLocale,
): BidderNotice[] {
  if (!event.accepted) return [];
  const text =
    event.kind === "counteroffer"
      ? locale === "tr"
        ? `${event.title} için yeni bir karşı teklif var.`
        : `You have a counteroffer on ${event.title}.`
      : locale === "tr"
        ? `${event.title} teklifinize yanıt verildi.`
        : `You have a response to your offer on ${event.title}.`;
  return [
    notice({
      category: "urgent",
      href: lotPath(locale, event.slug),
      key: `${event.kind}:${event.eventKey}:${event.recipientId}`,
      recipientId: event.recipientId,
      text,
    }),
  ];
}

function paymentNotices(
  event: Extract<BidderActivity, { type: "payment" }>,
  locale: BidderLocale,
): BidderNotice[] {
  const due = event.phase === "due";
  return [
    notice({
      category: due ? "urgent" : "informational",
      href: orderPath(locale, event.slug),
      key: `payment:${event.phase}:${event.eventKey}:${event.recipientId}`,
      recipientId: event.recipientId,
      text: due
        ? locale === "tr"
          ? `${event.title} için ödeme gerekiyor.`
          : `Payment is due for ${event.title}.`
        : locale === "tr"
          ? `${event.title} ödemesi tamamlandı.`
          : `Payment for ${event.title} is complete.`,
    }),
  ];
}

function settlementNotices(
  event: Extract<BidderActivity, { type: "settlement" }>,
  locale: BidderLocale,
): BidderNotice[] {
  if (!event.verified) return [];
  if (event.outcome === "won" && event.winnerId) return wonNotices(event, event.winnerId, locale);
  return (event.participants ?? []).map((recipientId) =>
    notice({
      category: "informational",
      href: lotPath(locale, event.slug),
      key: `${event.outcome}:${event.eventKey}:${recipientId}`,
      recipientId,
      text: closedText(event, locale),
    }),
  );
}

function wonNotices(
  event: Extract<BidderActivity, { type: "settlement" }>,
  winnerId: string,
  locale: BidderLocale,
) {
  const winner = notice({
    category: "urgent",
    href: orderPath(locale, event.slug),
    key: `won:${event.eventKey}:${winnerId}`,
    recipientId: winnerId,
    text: locale === "tr" ? `${event.title} müzayedesini kazandınız.` : `You won ${event.title}.`,
  });
  const losers = (event.loserIds ?? []).map((recipientId) =>
    notice({
      category: "informational",
      href: lotPath(locale, event.slug),
      key: `lost:${event.eventKey}:${recipientId}`,
      recipientId,
      text:
        locale === "tr"
          ? `${event.title} müzayedesini kazanamadınız.`
          : `You did not win ${event.title}.`,
    }),
  );
  return [winner, ...losers];
}

function closedText(event: Extract<BidderActivity, { type: "settlement" }>, locale: BidderLocale) {
  if (event.outcome === "reserve_not_met") {
    return locale === "tr"
      ? `${event.title} için rezerv tutarına ulaşılamadı.`
      : `The reserve was not met for ${event.title}.`;
  }
  return locale === "tr"
    ? `${event.title} müzayedesi iptal edildi.`
    : `The auction for ${event.title} was cancelled.`;
}

function notice(value: BidderNotice) {
  return value;
}

function lotPath(locale: BidderLocale, slug: string) {
  return `/${locale}/auctions/${slug}`;
}

function orderPath(locale: BidderLocale, slug: string) {
  return `/${locale}/account/orders/${slug}`;
}
