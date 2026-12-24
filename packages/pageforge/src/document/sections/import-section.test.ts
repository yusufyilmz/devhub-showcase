import { describe, expect, it } from "vitest";

import { id } from "../../__mocks__/fixtures";
import { readSection, serializeSection } from "./documents";
import { sectionReferences } from "./identity";
import { importSection } from "./import-section";

const image = { bytes: 42, id: id(2), label: "Vase", status: "approved" } as const;
const item = {
  actionLabel: "Buy vase",
  category: "clay",
  description: "Handmade in Madrid",
  href: "https://shop.example/checkout/vase",
  id: "vase",
  image: { alt: "Green glaze", src: image.id },
  price: "€48.00",
  title: "Studio vase",
};
const shop = {
  filters: {
    allLabel: "Shop all",
    label: "Collection",
    options: [{ id: "clay", label: "Ceramics" }],
  },
  items: [item],
  layout: "filtered",
  title: "Showroom",
};
const event = {
  audience: "Designers and researchers",
  date: "Saturday, 19 December",
  dateTime: "2026-12-19T10:00:00+01:00",
  description: "Join us for fieldwork.",
  eyebrow: "Workshop",
  id: "fieldwork",
  introduction: "A walk in the park.",
  labels: {
    about: "About the event",
    audience: "Who it is for",
    date: "Date",
    location: "Venue",
    registration: "Bookings",
    speakers: "Speakers",
    time: "Time",
  },
  location: "Open Studio",
  registration: {
    action: { href: "https://organizer.example/book", label: "Register now" },
    note: "Limited to 10",
    status: "Open",
  },
  speakers: [{ description: "Researcher", id: "alex", name: "Alex Morgan" }],
  time: "10:00–12:00",
  timeZone: "CET",
  title: "Fieldwork",
  venueAddress: "14 Workshop Lane, Madrid",
};
function convert(data: unknown) {
  return importSection(JSON.stringify(data), [image]);
}

describe("Shop and event section import", () => {
  it("supports the original collection and event fields without newer labels or notes", () => {
    const collection = convert({
      items: [
        { href: "#collection-cup", id: "cup", image: { alt: "", src: image.id }, title: "Cup" },
      ],
      layout: "editorial",
      title: "Objects",
    });
    expect(collection.draft.document.content).toMatchObject([
      {
        children: [
          {
            actions: [{ destination: { anchor: "collection-cup", type: "anchor" }, label: "Cup" }],
            media: { alt: "", assetId: image.id },
          },
        ],
      },
    ]);
    const workshop = convert({
      ...event,
      dateTime: "2026-12-19T10:00",
      introduction: undefined,
      labels: { ...event.labels, date: "Date and time", time: undefined },
      registration: { action: event.registration.action, status: "Registration open" },
    });
    expect(workshop.links).toEqual([event.registration.action.href]);
    expect(serializeSection(workshop.draft)).toContain("10:00–12:00 · CET");
  });
  it("converts prices, filter IDs, product copy, approved media and seller links into editable cards", () => {
    const { draft, links } = convert(shop);
    const refs = sectionReferences(draft);
    expect(refs.assetId).toEqual([image.id]);
    expect(links).toEqual([item.href]);
    expect(readSection(serializeSection(draft))).toEqual(draft);
    expect(draft.document.content).toMatchObject([
      {
        children: [
          {
            actions: [{ destination: { type: "external", url: item.href }, label: "Buy vase" }],
            body: "Handmade in Madrid\n€48.00",
            description: "Ceramics",
            kind: "card",
            media: { alt: "Green glaze", assetId: image.id },
            title: "Studio vase",
          },
        ],
        collection: "filtered-grid",
        kind: "group",
      },
    ]);
    expect(sectionReferences(convert(shop).draft).id.some((key) => refs.id.includes(key))).toBe(
      false,
    );
  });
  it("keeps editorial grids, anchors, resolved store paths and link-free sample cards distinct", () => {
    const { draft, links } = convert({
      items: [
        { ...item, href: "#collection" },
        { ...item, href: "/store/pot", id: "pot" },
        { ...item, actionLabel: "Sample tray", href: undefined, id: "tray" },
      ],
      layout: "editorial",
      origin: "https://shop.example",
    });
    expect(links).toEqual(["#collection", "https://shop.example/store/pot"]);
    const group = draft.document.content[0];
    if (group?.kind !== "group") throw new Error("expected grid");
    expect(group.collection).toBeUndefined();
    expect(group.layout).toBe("grid");
    expect(group.children[0]).toMatchObject({
      actions: [{ destination: { anchor: "collection", type: "anchor" } }],
    });
    expect(group.children[2]).not.toHaveProperty("actions");
    expect(group.children[2]).toMatchObject({ body: expect.stringContaining("Sample tray") });
    expect(
      convert({ ...shop, emptyMessage: "Back soon", items: [] }).draft.document.content,
    ).toMatchObject([{ body: "Back soon", kind: "text" }]);
  });
  it("keeps the event facts, audience, speakers and registration action in reading order", () => {
    const { draft, links } = convert(event);
    expect(links).toEqual([event.registration.action.href]);
    expect(draft.document.header).toMatchObject({
      description: event.introduction,
      eyebrow: event.eyebrow,
      title: event.title,
    });
    expect(draft.document.anchor).toBe(event.id);
    expect(readSection(serializeSection(draft))).toEqual(draft);
    const serialized = serializeSection(draft);
    for (const value of [
      event.date,
      event.dateTime,
      event.time,
      event.timeZone,
      event.location,
      event.venueAddress,
      event.audience,
      event.description,
      event.registration.note,
      "Alex Morgan",
      "Researcher",
      ...Object.values(event.labels),
    ])
      expect(serialized).toContain(value);
    expect(serialized.indexOf("Register now")).toBeLessThan(serialized.indexOf(event.description));
  });
  it("does not offer a stale registration link on closed events or show absent optional facts", () => {
    const { draft, links } = convert({
      ...event,
      audience: undefined,
      registration: { ...event.registration, open: false, status: "Closed" },
      speakers: [],
    });
    const serialized = serializeSection(draft);
    expect(links).toEqual([]);
    expect(serialized).toContain("Closed");
    for (const value of ["Register now", "https://organizer.example", "Speakers", "Who it is for"])
      expect(serialized).not.toContain(value);
    expect(convert({ ...event, registration: { status: "Waitlist only" } }).links).toEqual([]);
  });
  it("rejects unsafe URLs, unsupported sections, ambiguous IDs and malformed or oversized input", () => {
    for (const href of [
      "http://bad.example",
      "https://me:password@bad.example",
      "https://shop.example/checkout?client_secret=private",
      "https://shop.example/checkout?payment_intent_client_secret=private",
      "https://shop.example/checkout?session_id=private",
      "https://shop.example/checkout\u0000",
      "https://shop.example/checkout#access_token=private",
      "//bad.example",
      "/\\bad.example",
      "javascript:alert(1)",
      "https:malformed",
      "/checkout",
    ]) {
      expect(() => convert({ ...shop, items: [{ ...item, href }] })).toThrow();
      expect(() =>
        convert({ ...event, registration: { action: { href, label: "Buy" }, status: "Open" } }),
      ).toThrow();
    }
    for (const data of [
      { ...shop, items: [item, item] },
      { ...shop, items: Array.from({ length: 25 }, (_, n) => ({ ...item, id: String(n) })) },
      { ...shop, ownerId: "private" },
      { ...shop, origin: "https://shop.example/path" },
      { ...shop, items: [{ ...item, href: "//bad.example" }], origin: "https://shop.example" },
      { ...shop, items: [{ ...item, href: "/order\u0001" }], origin: "https://shop.example" },
      {
        ...shop,
        items: [{ ...item, href: "/order?api%5Fkey=private" }],
        origin: "https://shop.example",
      },
      { ...shop, items: [item, { ...item, category: "Ceramics", id: "bowl" }] },
      { ...event, speakers: [...event.speakers, ...event.speakers] },
    ])
      expect(() => convert(data)).toThrow();
    expect(() => importSection("invalid", [])).toThrow();
    expect(() => importSection(" ".repeat(250001), [])).toThrow();
  });
  it("rejects missing, revoked, pending and remote images before preview", () => {
    for (const assets of [
      [],
      [{ ...image, status: "revoked" }] as const,
      [{ ...image, status: "pending" }] as const,
    ]) {
      expect(() => importSection(JSON.stringify(shop), assets)).toThrow();
    }
    expect(() =>
      convert({
        ...shop,
        items: [{ ...item, image: { alt: "unapproved", src: "https://bad.example/photo" } }],
      }),
    ).toThrow();
  });
});
