import { describe, expect, it } from "vitest";

import { pageForgeSectionDraftSchema, visitPageForgeSectionIds } from "@internal/types/page";

import { id, text } from "../../__mocks__/fixtures";
import { availableSides, locate } from "../../document/sections/block-layout";
import { applySectionCommands } from "../../document/sections/commands";
import { createSection, readSection, serializeSection } from "../../document/sections/documents";
import { createSectionCatalog } from "./catalog";

const image = { bytes: 42, id: id(1), label: "Research archive", status: "approved" } as const;
const revoked = { ...image, id: id(2), status: "revoked" } as const;

function recipe(name: string) {
  const section = createSectionCatalog([revoked, image]).find((item) => item.kind === name)?.draft;
  const group = section?.document.content.find((node) => node.kind === "group");
  if (!section || !group) throw new Error(`Missing ${name} group`);
  return { group, section };
}

describe("Editable section catalog", () => {
  it("keeps unavailable downloads separate from approved images and owner accounts", () => {
    const { section } = recipe("Download guide");
    expect(section.document.preset).toEqual({ key: "downloads", version: 1 });
    expect(serializeSection(section)).not.toMatch(/assetId|destination|actions|profileId|cv\.pdf/);
    expect(section.document.content).toMatchObject(
      ["Curriculum vitae", "Studio brief", "Planning worksheet"].map((heading) => ({
        children: [
          { heading, kind: "text" },
          {
            children: [
              { enabled: false, title: "File name" },
              { enabled: false, title: "File type" },
              { enabled: false, title: "File size" },
              { description: "File unavailable", title: "Availability" },
            ],
            collection: "facts",
          },
        ],
        kind: "group",
      })),
    );
  });

  it("moves an explicitly linked resource with its metadata and rejects unsafe file links", () => {
    const { section, group } = recipe("Download guide");
    const fields = group.children[1];
    if (fields?.kind !== "group") throw new Error("Missing file metadata");
    const values = ["flower.mp4", "MP4", "Size unknown", "Available"];
    const link = (url: string) => ({
      destination: { type: "external" as const, url },
      id: id(7),
      kind: "button" as const,
      label: "Open flower.mp4 (MP4)",
    });
    const action = link("https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4");
    const status = fields.children.at(-1);
    if (!status) throw new Error("Missing availability");
    const edited = applySectionCommands(section, [
      ...fields.children.map(({ id }, index) => ({
        changes: { description: values[index] ?? "", enabled: true, kind: "card" as const },
        id,
        type: "update" as const,
      })),
      { index: 0, item: action, ownerId: status.id, slot: "actions", type: "insert-item" },
      { id: group.id, index: 2, parentId: null, type: "move" },
    ]);
    const saved = readSection(serializeSection(edited));
    expect(saved.document.content[2]).toMatchObject({
      children: [
        group.children[0],
        {
          children: fields.children.map(({ id }, index) => ({
            ...(id === status.id ? { actions: [action] } : {}),
            description: values[index],
            enabled: true,
            id,
          })),
        },
      ],
      id: group.id,
    });
    expect(saved.document.content.slice(0, 2)).toEqual(section.document.content.slice(1));
    for (const url of ["file:///cv.pdf", "/cv.pdf", "https://user:pass@example.org/file"]) {
      expect(() =>
        applySectionCommands(saved, [{ id: action.id, item: link(url), type: "replace-item" }]),
      ).toThrow();
    }
  });

  it("uses a single featured subscription tier and keeps every authored comparison row", () => {
    const offers = recipe("Subscription tiers").group.children;
    expect(offers).toMatchObject([
      { item: { meta: "€0", title: "Solo" } },
      {
        card: { shimmer: true },
        item: { highlight: true, meta: "€8 · Per person, monthly", title: "Team" },
      },
      { item: { meta: "Talk", title: "Company" } },
    ]);
    expect(offers.filter((offer) => offer.kind === "service" && offer.card?.shimmer)).toHaveLength(
      1,
    );
    const training = recipe("Training programmes").group.children;
    expect(training.map((offer) => offer.kind === "service" && offer.item.meta)).toEqual([
      "8 weeks · 2× week",
      "6 weeks · 3× week",
      "10 weeks · 2× week",
    ]);
    expect(training.some((offer) => offer.kind === "service" && offer.card?.shimmer)).toBe(false);
    const project = recipe("Project offers").group;
    expect(project.collection).toBe("comparison");
    expect(project.children[1]).toMatchObject({
      details: [
        "Best for — A complete small site",
        "Pages — Up to 5 pages",
        "Delivery — 3 weeks",
        "Revisions — 2 rounds",
        "Support — 30 days",
      ],
      item: { meta: "€2,400 / project" },
    });
  });

  it("restores published profile examples without inventing account or file permissions", () => {
    const catalog = createSectionCatalog([image]);
    const document = (name: string) =>
      catalog.find((entry) => entry.kind === name)?.draft?.document;
    expect(document("Editorial hero")?.header).toMatchObject({
      level: 1,
      title: "Designer who ships the front end.",
    });
    expect(document("Split image hero")?.content[0]).toMatchObject({
      children: [{ kind: "text" }, { kind: "media", media: { assetId: image.id, crop: "fit" } }],
      layout: "split",
    });
    expect(document("Photography hero")?.cover).toMatchObject({
      aspect: "16:9",
      assetId: image.id,
      enabled: true,
    });
    expect(document("Portfolio summary")?.content[0]).toMatchObject({
      actions: [{ destination: { url: "https://example.com/archive" } }],
      title: "The Atlas archive",
    });
    expect(JSON.stringify(document("About personal"))).not.toMatch(
      /cv\.pdf|mailto|email|profileId/,
    );
    const contributors = recipe("Contributors").group;
    expect(contributors.children).toHaveLength(9);
    expect(contributors.children[8]).toMatchObject({ title: "Contributor 9" });
    expect(recipe("Speaker grid").group.children[1]).toMatchObject({
      description: "Product engineer",
      title: "Marco Reyes",
    });
  });

  it("keeps all projects when optional artwork is missing and all academic terms when stacked", () => {
    const assets = [image, revoked, { ...image, id: id(3), label: "Second illustration" }];
    const catalog = createSectionCatalog(assets);
    const gallery = catalog.find((entry) => entry.kind === "Asymmetric gallery")?.draft;
    const group = gallery?.document.content[0];
    if (group?.kind !== "group") throw new Error("Missing projects");
    expect(group.layout).toBe("masonry");
    expect(
      group.children.every(
        (node) => node.kind === "card" && node.card?.presentation?.kind === "project",
      ),
    ).toBe(true);
    expect(group.children).toMatchObject([
      { media: { assetId: image.id }, title: "Wayfinder, a walking companion" },
      { media: { assetId: id(3) }, title: "Night Programme" },
      { title: "Ledger for small studios" },
      { title: "Corner Press" },
    ]);
    expect(recipe("Featured program").group.children[1]).toMatchObject({
      children: [{ title: "School kits" }, { title: "Street adoption" }],
      kind: "group",
      layout: "stack",
    });
    expect(recipe("Courses by term").group).toMatchObject({
      children: [{ description: "Autumn" }, { description: "Spring" }],
      layout: "split",
      smallScreens: "stack",
    });
  });

  it("uses an editable split presentation for biographies without losing the text when images are absent", () => {
    for (const assets of [[image], []]) {
      const catalog = createSectionCatalog(assets);
      for (const name of ["About personal", "About studio"]) {
        const node = catalog.find((entry) => entry.kind === name)?.draft?.document.content[0];
        if (node?.kind !== "card") throw new Error("Missing biography");
        expect(node.body).toBeTruthy();
        expect(node.card?.presentation).toMatchObject({
          kind: "content",
          layout: assets.length ? "split" : "stacked",
        });
        expect(node.media?.assetId).toBe(assets[0]?.id);
      }
    }
  });

  it("preserves individual skills, roles and publication destinations when reordered", () => {
    for (const kind of ["Skill groups", "Skill accordion", "Skill cards", "Skill list"]) {
      const { section, group } = recipe(kind);
      const first = group.children[0];
      if (first?.kind !== "service") throw new Error("Missing authored skill group");
      expect(first.details).toContain(kind === "Skill groups" ? "React" : "Prototyping");
      const updated = applySectionCommands(section, [
        { id: first.id, index: 2, parentId: group.id, type: "move" },
      ]);
      const saved = readSection(serializeSection(updated)).document.content[0];
      if (saved?.kind !== "group") throw new Error("Missing group");
      expect(saved.children[2]).toEqual(first);
    }
    expect(recipe("Role dossier").group.collection).toBe("accordion");
    expect(recipe("Career history").group.children).toMatchObject([
      { description: "Atlas Studio · June 2023 – Present" },
      { description: "North Press · April 2020 – May 2023" },
    ]);
    const paper = recipe("Publications").group.children[0];
    expect(paper).toMatchObject({
      actions: [
        {
          items: [
            {
              destination: { url: "https://example.com/publications/publications-1/pdf" },
              label: "PDF",
            },
            { label: "Data" },
            { label: "Cite" },
          ],
          kind: "quick-links",
        },
      ],
    });
    expect(recipe("Releases").group.children[0]).toMatchObject({
      description: "v0.4.0",
      title: "Retry with back-off",
    });
  });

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
      if (
        item.kind.startsWith("Artwork ") ||
        item.kind === "Gallery" ||
        item.kind === "Mixed" ||
        item.kind === "Gallery grid"
      )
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
