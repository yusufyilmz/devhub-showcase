import { z } from "zod";

import {
  type PageForgeAsset,
  type PageForgeSectionNode,
  pageForgeGalleryImageSchema,
  pageForgeListItemSchema,
  pageForgeSectionDraftSchema,
  pageForgeSectionLimits,
  pageForgeSlugSchema,
} from "@internal/types/page";

const id = () => crypto.randomUUID();
const title = pageForgeListItemSchema.shape.title;
const copy = z.string().max(3000);
// The URL becomes public. Reject common credential parameters even when
// copied from an OAuth redirect or a provider's private checkout session.
const credential =
  /(?:^|[_-])(?:(?:access|refresh|id)?token|(?:client)?secret|api[_-]?key|session[_-]?id|password|authorization|signature)$/i;
const url = z
  .string()
  .regex(/^https:\/\/[^/\\\s\p{Cc}][^\\\s\p{Cc}]*$/iu)
  .pipe(pageForgeListItemSchema.shape.url.unwrap())
  .refine((value) => {
    const target = new URL(value);
    const fragment = new URLSearchParams(target.hash.slice(1));
    return ![...target.searchParams.keys(), ...fragment.keys()].some((key) => credential.test(key));
  });
const origin = url.refine((value) => `${new URL(value).origin}/` === value);
const image = z.strictObject({
  alt: pageForgeGalleryImageSchema.shape.alt,
  src: pageForgeGalleryImageSchema.shape.assetId,
});
const item = z.strictObject({
  actionLabel: title.optional(),
  category: title.optional(),
  description: copy.optional(),
  href: z.string().min(1).max(2000).optional(),
  id: title,
  image: image.optional(),
  price: title.optional(),
  title,
});
function unique(rows: { id: string }[]) {
  return new Set(rows.map((row) => row.id)).size === rows.length;
}
const filters = z.strictObject({
  allLabel: title,
  label: title,
  options: z
    .array(z.strictObject({ id: title, label: title }))
    .max(pageForgeSectionLimits.children)
    .refine(unique),
});
const shop = z.strictObject({
  description: copy.optional(),
  emptyMessage: copy.optional(),
  filters: filters.optional(),
  items: z.array(item).max(pageForgeSectionLimits.children).refine(unique),
  layout: z.enum(["filtered", "editorial"]),
  origin: origin.optional(),
  title: title.optional(),
});
const registration = z.strictObject({
  action: z.strictObject({ href: url, label: title }).optional(),
  note: copy.optional(),
  open: z.boolean().optional(),
  status: copy.min(1),
});
const event = z.strictObject({
  audience: copy.optional(),
  date: title,
  dateTime: z.union([z.iso.datetime({ local: true, offset: true }), z.iso.date()]).optional(),
  description: z.string().min(1).max(12000),
  eyebrow: title.optional(),
  id: pageForgeSlugSchema.optional(),
  introduction: copy.optional(),
  labels: z.strictObject({
    about: title,
    audience: title,
    date: title,
    location: title,
    registration: title.optional(),
    speakers: title,
    time: title.optional(),
  }),
  location: copy.min(1),
  registration: registration.optional(),
  speakers: z
    .array(z.strictObject({ description: copy.optional(), id: title, name: title }))
    .max(pageForgeSectionLimits.children - 2)
    .refine(unique)
    .optional(),
  time: title.optional(),
  timeZone: title.optional(),
  title,
  venueAddress: copy.optional(),
});

type Card = Extract<PageForgeSectionNode, { kind: "card" }>;
type Group = Extract<PageForgeSectionNode, { kind: "group" }>;
const lines = (...values: (string | undefined)[]) => values.filter(Boolean).join("\n");
function group<T extends Group["children"]>(
  layout: Group["layout"],
  children: T,
  collection?: Group["collection"],
) {
  return { children, collection, id: id(), kind: "group", layout } as const;
}

// Relative product paths must resolve against a store chosen by the author,
// never against the Studio host. Only slug anchors stay local.
function destination(href: string, store?: string) {
  if (href.startsWith("#"))
    return { anchor: pageForgeSlugSchema.parse(href.slice(1)), type: "anchor" } as const;
  if (store && /^\/(?![\\/])[^\\\s\p{Cc}]*$/u.test(href)) {
    const target = new URL(href, store);
    if (target.origin !== new URL(store).origin) throw new RangeError("Invalid store path");
    return { type: "external", url: url.parse(target.href) } as const;
  }
  return { type: "external", url: url.parse(href) } as const;
}

function action(
  label: string,
  href: string,
  links: string[],
  store?: string,
): NonNullable<Card["actions"]> {
  const target = destination(href, store);
  links.push(target.type === "external" ? target.url : `#${target.anchor}`);
  return [{ destination: target, id: id(), kind: "studio-button", label }];
}

function shopSection(
  data: z.output<typeof shop>,
  assets: readonly PageForgeAsset[],
  links: string[],
) {
  const approved = new Set(
    assets.filter((asset) => asset.status === "approved").map((asset) => asset.id),
  );
  const categories = new Map(data.filters?.options.map(({ id, label }) => [id, label]));
  const filtered = data.layout === "filtered";
  // The native category control groups cards by their displayed label.
  // Never silently combine two different source categories into one filter.
  if (filtered) {
    const ids = new Set(data.items.flatMap(({ category }) => (category ? [category] : [])));
    const labels = new Set([...ids].map((id) => categories.get(id) ?? id));
    if (labels.size !== ids.size) throw new RangeError("Ambiguous category labels");
  }
  const cards = data.items.map((entry): Card => {
    const { image, price, href, actionLabel, category } = entry;
    if (image && !approved.has(image.src)) throw new RangeError("Unapproved image");
    return {
      ...(href && { actions: action(actionLabel ?? entry.title, href, links, data.origin) }),
      body: lines(entry.description, price, href ? undefined : actionLabel),
      card: { interaction: "static", presentation: { kind: "project" } },
      ...(category && { description: categories.get(category) ?? category }),
      id: id(),
      kind: "card",
      ...(image && {
        media: {
          alt: image.alt,
          aspect: filtered ? "1:1" : "3:2",
          assetId: image.src,
          crop: "fit",
        },
      }),
      title: entry.title,
    };
  });
  const grid = group(filtered ? "stack" : "grid", cards, filtered ? "filtered-grid" : undefined);
  return {
    content: cards.length ? [grid] : [{ body: data.emptyMessage ?? "", id: id(), kind: "text" }],
    header: {
      description: data.description,
      title: data.title,
      variant: filtered ? "standard" : "display",
    },
    preset: { key: "collection-grid", version: 1 },
  };
}

function eventSection(data: z.output<typeof event>, links: string[]) {
  const { labels, registration, speakers } = data;
  const time = [data.time, data.timeZone].filter(Boolean).join(" · ");
  const facts: Card[] = [];
  function fact(label: string, value: string, note?: string) {
    facts.push({ body: note, description: value, id: id(), kind: "card", title: label });
  }
  fact(labels.date, data.date, lines(labels.time ? undefined : time, data.dateTime));
  if (time && labels.time) fact(labels.time, time);
  fact(labels.location, data.location, data.venueAddress);
  if (data.audience) fact(labels.audience, data.audience);
  if (registration) {
    const cta = registration.open === false ? undefined : registration.action;
    facts.push({
      ...(cta && { actions: action(cta.label, cta.href, links) }),
      body: registration.note,
      description: labels.registration ? registration.status : undefined,
      id: id(),
      kind: "card",
      title: labels.registration ?? registration.status,
    });
  }
  const story: Extract<PageForgeSectionNode, { kind: "text" | "card" }>[] = [
    { body: data.description, heading: labels.about, id: id(), kind: "text" },
  ];
  if (speakers?.length) {
    story.push({ body: "", heading: labels.speakers, id: id(), kind: "text" });
    for (const speaker of speakers)
      story.push({ body: speaker.description, id: id(), kind: "card", title: speaker.name });
  }
  return {
    anchor: data.id,
    content: [group("split", [group("stack", facts), group("stack", story)])],
    header: { description: data.introduction, eyebrow: data.eyebrow, title: data.title },
    preset: { key: "event-detail", version: 1 },
  };
}

// The earlier section props are an input format only. Never copy their IDs,
// fetch images, or persist unrecognized fields in the editable composition.
export function importSection(json: string, assets: readonly PageForgeAsset[]) {
  if (
    json.length > pageForgeSectionLimits.bytes ||
    new TextEncoder().encode(json).length > pageForgeSectionLimits.bytes
  )
    throw new RangeError("Section exceeds the page size limit");
  const input: unknown = JSON.parse(json);
  const links: string[] = [];
  const fields =
    input && typeof input === "object" && Object.hasOwn(input, "items")
      ? shopSection(shop.parse(input), assets, links)
      : eventSection(event.parse(input), links);
  const draft = pageForgeSectionDraftSchema.parse({
    document: { ...fields, kind: "composition", schemaVersion: 2 },
    id: id(),
  });
  return { draft, links };
}
