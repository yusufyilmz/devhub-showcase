import { describe, expect, it } from "vitest";

import { pageForgeSectionSchema } from "./schema";
import { pageForgeSectionDraftSchema, pageForgeSectionNodeSchema } from "./section-draft";

const id = (n: number) => `10000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const text = (n: number) => ({ body: "Hello", id: id(n), kind: "text" });
const group = (n: number, children: unknown[]) => ({
  children,
  id: id(n),
  kind: "group",
  layout: "grid",
});
const draft = (content: unknown[], extra: object = {}) => ({
  document: { content, kind: "composition", schemaVersion: 2, ...extra },
  id: id(1),
});
const entries = (n: number, start = 10) => Array.from({ length: n }, (_, i) => text(i + start));

describe("PageForge section draft boundary", () => {
  it("allows nested cards to bind title and summary while rejecting expressions and foreign scope", () => {
    const source = { collection: "journal", entry: "opening", kind: "post" };
    const title = { ...source, field: "title" };
    const summary = { ...source, field: "summary" };
    const card = {
      binding: summary,
      body: "Read later",
      id: id(3),
      kind: "card",
      title: "News",
      titleSource: { binding: title },
    };
    const example = draft([group(2, [card])]);
    expect(pageForgeSectionDraftSchema.parse(JSON.parse(JSON.stringify(example)))).toEqual(example);
    for (const change of [
      { titleSource: { binding: summary } },
      { titleSource: { binding: { ...title, siteId: id(4) } } },
      { binding: { ...summary, collection: "other-site/journal" } },
      { binding: { ...summary, entry: "{{ currentUser }}" } },
      { binding: { ...summary, field: "metadata.email" } },
      { binding: { ...summary, kind: "unknown" } },
    ]) {
      const invalid = draft([group(2, [{ ...card, ...change }])]);
      expect(pageForgeSectionDraftSchema.safeParse(invalid).success).toBe(false);
    }
  });

  it("only allows Markdown in authored text, including inside nested groups", () => {
    const binding = { collection: "news", entry: "spring", field: "summary", kind: "post" };
    const authored = { ...text(4), format: "markdown" };
    const bound = { ...text(4), binding };
    const combined = { ...authored, binding };
    expect(pageForgeSectionNodeSchema.parse(authored)).toEqual(authored);
    expect(pageForgeSectionNodeSchema.parse(bound)).toEqual(bound);
    expect(pageForgeSectionNodeSchema.safeParse(combined).success).toBe(false);
    expect(
      pageForgeSectionDraftSchema.safeParse(draft([group(2, [group(3, [combined])])])).success,
    ).toBe(false);
  });
  it("round trips a blank or mixed body separately from saved documents", () => {
    for (const example of [
      draft([]),
      draft([text(2), group(3, [group(4, [text(5)])])], {
        header: { enabled: false, title: "Hello" },
        name: "Events",
      }),
    ]) {
      expect(pageForgeSectionDraftSchema.parse(JSON.parse(JSON.stringify(example)))).toEqual(
        example,
      );
      expect(pageForgeSectionSchema.safeParse(example.document).success).toBe(false);
    }
  });
  it("enforces kinds, shape, version, depth, sibling and total budgets independently", () => {
    expect(
      pageForgeSectionDraftSchema.parse(draft([group(2, entries(24)), group(3, entries(22, 40))])),
    ).toBeDefined();
    for (const invalid of [
      draft([text(1)]),
      draft([group(2, [text(3)]), text(3)]),
      draft([{ ...text(2), style: "bad" }]),
      draft([group(2, [group(3, [group(4, [])])])]),
      draft([draft([])]),
      draft(entries(25)),
      draft([group(2, entries(24)), group(3, entries(23, 40))]),
      draft([], { schemaVersion: 3 }),
      draft([], { background: { customGradient: { type: "linear" }, gradient: "primary" } }),
      draft([], { theme: { mode: "inherit" } }),
      draft([], { header: { enabled: null } }),
      draft([], { name: " " }),
      draft([], { kind: "list" }),
      draft([], { visible: true }),
    ])
      expect(pageForgeSectionDraftSchema.safeParse(invalid).success).toBe(false);
  });
  it("checks item identities, references, credentials, asset counts and disabled actions", () => {
    const action = {
      destination: { nodeId: id(2), type: "node" },
      id: id(3),
      kind: "button",
      label: "View",
    };
    const footer = { actions: [action], enabled: false };
    const images = Array.from({ length: 48 }, (_, i) => ({
      alt: "",
      assetId: id(4),
      id: id(50 + i),
    }));
    const gallery = { id: id(2), images, kind: "gallery", layout: "grid" };
    expect(pageForgeSectionDraftSchema.parse(draft([gallery], { footer }))).toBeDefined();
    for (const invalid of [
      draft([], { footer }),
      draft([text(2), text(3)], { footer }),
      draft([{ ...gallery, images: [...images, { ...images[0], id: id(99) }] }]),
      draft([{ ...gallery, images: [images[0], images[0]] }]),
      ...["javascript:alert(1)", "https://user:pw@example.org"].map((url) =>
        draft([], { footer: { actions: [{ ...action, destination: { type: "external", url } }] } }),
      ),
    ])
      expect(pageForgeSectionDraftSchema.safeParse(invalid).success).toBe(false);
  });
});
