export type SellerLocale = "en" | "tr";

export type SellerActivity =
  | {
      actorId: string;
      day: string;
      eventKey: string;
      itemId: string;
      itemTitle: string;
      liked: boolean;
      ownerId: string;
      type: "like";
    }
  | {
      actorId?: string;
      actorPublic: boolean;
      eventKey: string;
      failed: boolean;
      itemTitle: string;
      ownerId: string;
      slug: string;
      type: "offer";
    }
  | {
      eventKey: string;
      itemTitle: string;
      ownerId: string;
      phase: "ended";
      slug: string;
      type: "auction";
    }
  | {
      eventKey: string;
      itemTitle: string;
      ownerId: string;
      phase: "cancelled" | "completed" | "pending_payment";
      slug: string;
      type: "sale";
    }
  | {
      decision: "approved" | "changes_requested" | "rejected";
      eventKey: string;
      failed: boolean;
      itemTitle: string;
      ownerId: string;
      type: "moderation";
    };

export type SellerNotice = {
  href: string;
  key: string;
  ownerId: string;
  text: string;
  title: string;
};

export function sellerNotices(
  events: SellerActivity[],
  options: { locale: SellerLocale; ownerId: string; seenKeys?: string[] },
): SellerNotice[] {
  const seen = new Set(options.seenKeys ?? []);
  const notices: SellerNotice[] = [];
  const likes = new Map<string, { actors: Set<string>; day: string; title: string }>();

  for (const event of events) {
    if (event.ownerId !== options.ownerId) continue;
    if (event.type === "like") {
      recordLike(likes, event, options.ownerId);
      continue;
    }
    const notice = noticeFor(event, options.locale);
    if (!notice || seen.has(notice.key)) continue;
    seen.add(notice.key);
    notices.push(notice);
  }

  for (const [itemId, digest] of likes) {
    if (digest.actors.size === 0) continue;
    const key = `likes:${itemId}:${digest.day}`;
    if (seen.has(key)) continue;
    notices.push({
      href: `/${options.locale}/account/items`,
      key,
      ownerId: options.ownerId,
      text: likeText(digest.actors.size, options.locale),
      title: digest.title,
    });
  }

  return notices;
}

function recordLike(
  likes: Map<string, { actors: Set<string>; day: string; title: string }>,
  event: Extract<SellerActivity, { type: "like" }>,
  ownerId: string,
) {
  if (event.actorId === ownerId) return;
  const current = likes.get(event.itemId) ?? {
    actors: new Set<string>(),
    day: event.day,
    title: event.itemTitle,
  };
  if (event.liked) current.actors.add(event.actorId);
  else current.actors.delete(event.actorId);
  likes.set(event.itemId, current);
}

function noticeFor(event: SellerActivity, locale: SellerLocale): SellerNotice | null {
  if (event.type === "like") return null;
  if ("failed" in event && event.failed) return null;
  if (event.type === "sale" && event.phase === "cancelled") return null;
  return {
    href: hrefFor(event, locale),
    key: keyFor(event),
    ownerId: event.ownerId,
    text: textFor(event, locale),
    title: event.itemTitle,
  };
}

function keyFor(event: Exclude<SellerActivity, { type: "like" }>) {
  return `${event.type}:${event.eventKey}`;
}

function hrefFor(event: Exclude<SellerActivity, { type: "like" }>, locale: SellerLocale) {
  if (event.type === "offer" || event.type === "moderation") {
    const page = event.type === "offer" ? "account/auctions" : "account/items";
    return `/${locale}/${page}`;
  }
  if (event.type === "auction") return `/${locale}/auctions/${event.slug}`;
  return `/${locale}/account/orders/${event.slug}`;
}

function textFor(event: Exclude<SellerActivity, { type: "like" }>, locale: SellerLocale) {
  if (event.type === "offer") return offerText(event, locale);
  if (event.type === "auction") {
    return locale === "tr"
      ? `${event.itemTitle} müzayedeniz sona erdi.`
      : `Your auction for ${event.itemTitle} ended.`;
  }
  if (event.type === "sale") return saleText(event, locale);
  return moderationText(event, locale);
}

function offerText(event: Extract<SellerActivity, { type: "offer" }>, locale: SellerLocale) {
  if (event.actorPublic && event.actorId) {
    return locale === "tr"
      ? `${event.actorId}, ${event.itemTitle} için teklif verdi.`
      : `${event.actorId} made an offer on ${event.itemTitle}.`;
  }
  return locale === "tr"
    ? `${event.itemTitle} için yeni bir teklif var.`
    : `You have a new offer on ${event.itemTitle}.`;
}

function saleText(event: Extract<SellerActivity, { type: "sale" }>, locale: SellerLocale) {
  if (event.phase === "pending_payment") {
    return locale === "tr"
      ? `${event.itemTitle} satışı ödeme bekliyor.`
      : `A sale of ${event.itemTitle} is pending payment.`;
  }
  return locale === "tr"
    ? `${event.itemTitle} satın alımı onaylandı.`
    : `The purchase of ${event.itemTitle} is confirmed.`;
}

function moderationText(
  event: Extract<SellerActivity, { type: "moderation" }>,
  locale: SellerLocale,
) {
  if (event.decision === "changes_requested") {
    return locale === "tr"
      ? `${event.itemTitle} için değişiklik istendi.`
      : `Changes were requested for ${event.itemTitle}.`;
  }
  if (event.decision === "rejected") {
    return locale === "tr"
      ? `${event.itemTitle} yayına alınmadı.`
      : `${event.itemTitle} was not approved.`;
  }
  return locale === "tr" ? `${event.itemTitle} onaylandı.` : `${event.itemTitle} was approved.`;
}

function likeText(count: number, locale: SellerLocale) {
  if (locale === "tr") return `${count} kişi ürününüzü beğendi.`;
  const people = count === 1 ? "person" : "people";
  return `${count} ${people} liked your item.`;
}
