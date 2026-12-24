// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { PageForgeDevice } from "@internal/types/page";

import { createSectionCatalog } from "../catalog/sections/catalog";
import { applySectionCommands } from "../document/sections/commands";
import { readSection, serializeSection } from "../document/sections/documents";
import { copySection, sectionReferences } from "../document/sections/identity";
import { ComposedSection } from "./ComposedSection";

function fixture(name: string, asContent = false) {
  const draft = createSectionCatalog([], asContent).find(({ kind }) => kind === name)?.draft;
  if (!draft) throw new Error("Missing sample");
  const section = readSection(serializeSection(draft));
  const group = section.document.content.find((node) => node.kind === "group");
  if (group?.kind !== "group") throw new Error("Missing collection");
  const view = (device?: PageForgeDevice) =>
    render(
      <ComposedSection
        assetUrl={(id) => `/image/${id}`}
        device={device}
        hrefForPage={() => undefined}
        section={section}
        tools={
          device
            ? { block: (node) => <button type="button">Edit {node.id}</button>, split: () => null }
            : undefined
        }
        width="contained"
      />,
    ).container;
  return { group, section, view };
}

describe("Reusable card collections", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("uses the first visible current milestone on a phone without changing the saved order", () => {
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: vi.fn(),
      matches: false,
      removeEventListener: vi.fn(),
    }));
    const { group, view } = fixture("Project timeline");
    const [first, second] = group.children;
    if (first?.kind !== "card" || second?.kind !== "card") throw new Error("Missing milestones");
    first.visibility = { phone: false };
    first.current = true;
    second.current = true;
    const visitor = view();
    expect(visitor.querySelectorAll('[aria-current="step"]')).toHaveLength(1);
    expect(visitor.querySelector('[aria-current="step"]')?.textContent).toContain(second.title);
    expect(view("desktop").querySelector('[aria-current="step"]')?.textContent).toContain(
      first.title,
    );
  });

  it.each(["Testimonials", "Project spotlight"])(
    "pairs each quotation with its own attribution in %s",
    (name) => {
      const { group, view } = fixture(name, true);
      const first = group.children[0];
      if (first?.kind !== "card") throw new Error("Missing quote");
      first.actions = [
        {
          destination: { type: "external", url: "https://example.test/quote" },
          id: crypto.randomUUID(),
          kind: "button",
          label: "Original",
        },
      ];
      first.card = { ...first.card, theme: { mode: "dark" } };
      const root = view("desktop");
      const quote = root.querySelector(`[data-block="${first.id}"]`);
      expect(quote?.querySelector("blockquote")?.textContent).toBe(first.body);
      expect(quote?.querySelector("figcaption")?.textContent).toContain(first.title);
      expect(quote?.querySelector("figcaption")?.textContent).toContain(first.description);
      expect(quote?.querySelector("a")?.getAttribute("href")).toBe("https://example.test/quote");
      expect(quote?.querySelector("button")?.textContent).toBe(`Edit ${first.id}`);
    },
  );

  it.each(["Contact information", "Property", "Stats", "Project dashboard"])(
    "keeps labels and their authored values together in %s",
    (name) => {
      const { group, view } = fixture(name);
      const root = view();
      const rows = root.querySelectorAll("dl");
      expect(rows.length).toBe(group.children.length);
      group.children.forEach((card, i) => {
        if (card.kind !== "card") throw new Error("Missing card");
        expect(rows[i]?.querySelector("dt")?.textContent).toBe(card.title);
        expect(rows[i]?.querySelector("dd")?.textContent).toContain(card.description ?? card.body);
        expect(root.textContent).toContain(card.body);
      });
      if (group.collection === "metrics") {
        expect(root.querySelector('[data-source="authored"]')).toBeTruthy();
        expect(root.querySelector('[role="img"]')).toBeNull();
      }
    },
  );

  it.each(["How to", "Quickstart", "Project timeline", "Studies", "Work experience"])(
    "uses authored order and stable edit targets in %s",
    (name) => {
      const { group, view } = fixture(name);
      group.children.reverse();
      const first = group.children[0];
      if (first?.kind !== "card") throw new Error("Missing step");
      first.visibility = { phone: false };
      const editor = view("desktop");
      expect(editor.querySelector("ol > li [data-block]")?.getAttribute("data-block")).toBe(
        first.id,
      );
      expect(editor.querySelectorAll("ol > li")).toHaveLength(group.children.length);
      if (first.description)
        expect(editor.querySelector("li")?.textContent).toContain(first.description);
      expect(view("phone").querySelectorAll("ol > li")).toHaveLength(group.children.length - 1);
      const visitor = view();
      expect(visitor.querySelector("ol > li")?.classList.contains("max-md:hidden")).toBe(true);
      expect(visitor.textContent).not.toContain(`Edit ${first.id}`);
    },
  );

  it("only enables code copy for an explicitly fenced sample", () => {
    const { group, view } = fixture("Quickstart");
    const root = view();
    expect(root.querySelector("pre code")?.textContent).toBe("pnpm install");
    expect(root.querySelector("pre")?.getAttribute("data-language")).toBe("sh");
    expect(root.textContent).toContain("Copy code");
    const first = group.children[0];
    if (first?.kind !== "card") throw new Error("Missing step");
    first.body = "Read the instructions.\n\nNo commands here.";
    expect(view().querySelector("ol > li")?.querySelector("code")).toBeNull();
  });

  it.each(["Testimonials", "Property", "Project dashboard", "Quickstart", "Studies"])(
    "keeps content and references intact during a layout switch and remaps copies in %s",
    (name) => {
      const { group, section } = fixture(name);
      const changed = applySectionCommands(section, [
        {
          id: group.id,
          settings: {
            collection: group.collection === "quotes" ? "facts" : "quotes",
            layout: "stack",
          },
          type: "layout",
        },
      ]);
      const saved = readSection(serializeSection(changed));
      const updated = saved.document.content.find((node) => node.kind === "group");
      expect(updated?.children).toEqual(group.children);
      const previous = new Set(sectionReferences(saved).id);
      const copy = copySection(saved, () => crypto.randomUUID());
      expect(sectionReferences(copy).id.some((id) => previous.has(id))).toBe(false);
    },
  );

  it("keeps the editor's visibility choices for optional quote context and copy", () => {
    const { group, view } = fixture("Testimonials");
    const card = group.children[0];
    if (card?.kind !== "card") throw new Error("Missing quote");
    card.card = { showDescription: false };
    expect(view().querySelector("figcaption")?.textContent).toBe(card.title);
    card.card = { showBody: false };
    const root = view();
    expect(root.textContent).not.toContain(card.body);
    expect(root.textContent).toContain(card.title);
  });
});
