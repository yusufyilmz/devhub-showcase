import { describe, expect, it } from "vitest";

import { pageForgeSectionDraftSchema, visitPageForgeSectionIds } from "@shared/types/page";

import { id, text } from "../__mocks__/fixtures";
import { availableSides, locate } from "./block-layout";
import { createSectionCatalog } from "./catalog";
import { applySectionCommands } from "./commands";
import { createSection, readSection, serializeSection } from "./documents";

const image = { bytes: 42, id: id(1), label: "Research archive", status: "approved" } as const;
const revoked = { ...image, id: id(2), status: "revoked" } as const;

function recipe(name: string) {
  const section = createSectionCatalog([revoked, image]).find((item) => item.kind === name)?.draft;
  const group = section?.document.content.find((node) => node.kind === "group");
  if (!section || !group) throw new Error(`Missing ${name} group`);
  return { group, section };
}

describe("Editable section catalog", () => {
  it("allocates independent, serializable blocks and never imports sample URLs or revoked images", () => {
    const ids = new Set<string>();
    for (const asContent of [false, true]) {
      const entries = createSectionCatalog([revoked, image], asContent);
      expect(new Set(entries.map((entry) => entry.kind)).size).toBe(entries.length);
      for (const { draft } of entries) {
        if (!draft) throw new Error("Missing section");
        const saved = serializeSection(draft);
        expect(readSection(saved)).toEqual(draft);
        expect(saved).not.toContain("/examples/");
        if (asContent) {
          expect(draft.document.header).toBeUndefined();
          expect(draft.document.footer).toBeUndefined();
          expect(draft.document.content.length).toBeGreaterThan(0);
          const target = createSection(id(8));
          const inserted = applySectionCommands(
            target,
            draft.document.content.map((node, index) => ({
              index,
              node,
              parentId: null,
              type: "insert",
            })),
          );
          expect(inserted.document.content).toEqual(draft.document.content);
        }
        visitPageForgeSectionIds(draft, (key, value) => {
          if (key === "assetId") expect(value).toBe(image.id);
          if (key !== "id") return;
          expect(ids.has(value)).toBe(false);
          ids.add(value);
        });
      }
    }
  });

  it("switches service presentations without rewriting items or losing their media and actions", () => {
    const { section, group } = recipe("Pricing");
    group.collection = "packages";
    const item = group.children[0];
    if (item?.kind !== "service") throw new Error("Missing service");
    expect(item.item).toMatchObject({ meta: "€250", title: "Spot illustration" });
    expect(item.actions?.[0]).toMatchObject({
      destination: { type: "external", url: "https://example.com/commissions/spot" },
    });
    item.media = { alt: image.label, assetId: image.id };
    item.visibility = { phone: false };
    let current = section;
    for (const collection of [
      "accordion",
      "tabs",
      "carousel",
      "gallery",
      "list",
      "numbered",
      "index",
      "packages",
      undefined,
    ] as const) {
      current = readSection(
        serializeSection(
          applySectionCommands(current, [
            collection
              ? { id: group.id, settings: { collection, layout: group.layout }, type: "layout" }
              : { field: "collection", id: group.id, type: "reset-node" },
          ]),
        ),
      );
      const next = current.document.content[0];
      if (next?.kind !== "group") throw new Error("Missing service collection");
      expect(next.collection).toBe(collection);
      expect(next.children).toEqual(group.children);
      const found = locate([next], item.id);
      if (!found) throw new Error("Lost service");
      expect(availableSides(found).length === 0).toBe(!!collection);
    }
    group.children.push(text(7));
    expect(pageForgeSectionDraftSchema.safeParse(section).success).toBe(false);
  });

  it("uses the original editorial, service package, academic and schedule entries", () => {
    expect(recipe("Service packages").group.children).toMatchObject([
      { item: { meta: "from €600", title: "The day" } },
      { item: { title: "The table" } },
      { details: ["Venue search", "Styling", "Two leads on site"] },
    ]);
    expect(recipe("Numbered services").group.children[0]).toMatchObject({
      item: { title: "Identity" },
    });
    expect(recipe("Service index").group.children[0]).toMatchObject({ item: { meta: "Flowers" } });
    expect(recipe("Courses by term").group.children[0]).toMatchObject({
      body: "MSc",
      description: "Autumn",
      title: "Hydrology for planners",
    });
    expect(recipe("Featured program").group.children[0]).toMatchObject({
      media: { assetId: image.id, crop: "fit" },
      title: "Verge planting",
    });
    expect(recipe("Weekly sessions").group.children.at(-1)).toMatchObject({ body: "Full" });
  });

  it("builds a working contents list instead of saving placeholder anchors", () => {
    const contents = createSectionCatalog([]).find(
      (entry) => entry.kind === "Table of contents",
    )?.draft;
    if (!contents) throw new Error("Missing table of contents");
    const group = readSection(serializeSection(contents)).document.content[0];
    if (group?.kind !== "group") throw new Error("Missing content group");
    const [links, ...chapters] = group.children;
    if (links?.kind !== "links") throw new Error("Missing links");
    expect(links.items.map(({ destination }) => destination)).toEqual(
      chapters.map((chapter) => ({ nodeId: chapter.id, type: "node" })),
    );
  });

  it("uses editable card groups for reusable bodies, including single-item examples", () => {
    const cases = {
      facts: ["Contact information", "Property", "Studio profile", "Case study"],
      metrics: ["Stats", "Project dashboard"],
      quotes: ["Testimonials", "Project spotlight"],
      steps: ["How to", "Quickstart"],
      timeline: ["Studies", "Work experience", "Project timeline"],
    };
    for (const [collection, names] of Object.entries(cases)) {
      for (const name of names) {
        const { group } = recipe(name);
        expect(group.collection).toBe(collection);
        expect(group.children.every((node) => node.kind === "card")).toBe(true);
      }
    }
    expect(recipe("Quickstart").group.children[0]).toMatchObject({
      body: expect.stringContaining("```sh\npnpm install\n```"),
    });
  });

  it("keeps the original feature copy and uses uncropped owner artwork when available", () => {
    for (const name of ["Features · Product Bento", "Features · Walkthrough"]) {
      const { group, section } = recipe(name);
      expect(section.document.header?.title).toBe("What Atlas can do");
      expect(group.children).toMatchObject([
        {
          kind: "card",
          media: { alt: image.label, assetId: image.id, crop: "fit" },
          title: "Filter reports",
        },
        { kind: "card", title: "Save collections" },
        { kind: "card", title: "Share a view" },
      ]);
    }
    for (const item of createSectionCatalog([revoked])) {
      if (item.kind === "Gallery" || item.kind === "Mixed" || item.kind === "Gallery grid")
        expect(item.draft).toBeUndefined();
      else {
        if (!item.draft) throw new Error("Missing no-image fallback");
        expect(serializeSection(item.draft)).not.toContain("assetId");
      }
    }
  });

  it("uses editable questions and links and never presents a fake connected form or booking widget", () => {
    const catalog = createSectionCatalog([]);
    const content = (name: string) =>
      catalog.find((item) => item.kind === name)?.draft?.document.content;
    expect(content("Tabbed section")?.[0]).toMatchObject({
      items: [{ question: "Brief" }, { question: "Process" }, { question: "Outcome" }],
      kind: "faq",
      layout: "tabs",
    });
    expect(content("Calendar link")?.[0]).toMatchObject({
      actions: [{ destination: { type: "external", url: "https://example.com/book" } }],
      kind: "card",
    });
    expect(content("Contact form")).toBeUndefined();
  });

  it("labels fictional examples and keeps account data, provider actions and images out", () => {
    const catalog = createSectionCatalog([image]);
    for (const kind of [
      "Task planner",
      "Weekly planner",
      "Calendar",
      "Board collection",
      "Kanban board",
      "Reminders",
      "Notifications",
      "Fitness metrics",
      "Fitness agenda",
      "Fitness week",
      "Workout",
      "Meal",
      "Assistant conversation",
      "Chat welcome",
      "AI prompt starter",
    ]) {
      const sample = catalog.find((item) => item.kind === kind);
      if (!sample?.draft) throw new Error(`Missing ${kind}`);
      expect(sample.subtitle).toContain("Sample");
      expect(sample.draft.document.header?.description).toContain("Sample");
      const section = serializeSection(sample.draft);
      expect(section).not.toMatch(
        /"(actions|assetId|destination|binding|collectionId|url|widget)"|https?:/,
      );
      const [group] = sample.draft.document.content;
      if (group?.kind !== "group" || !group.children[0]) throw new Error("Missing sample group");
      const edited = applySectionCommands(sample.draft, [
        {
          changes: { kind: "card", title: "Updated sample" },
          id: group.children[0].id,
          type: "update",
        },
        { id: group.children[0].id, index: 1, parentId: group.id, type: "move" },
      ]);
      const saved = readSection(serializeSection(edited)).document.content[0];
      if (saved?.kind !== "group") throw new Error("Missing saved group");
      expect(saved.children[1]).toMatchObject({
        id: group.children[0].id,
        title: "Updated sample",
      });
    }
  });
});
