// @vitest-environment jsdom

import { renderToStaticMarkup } from "react-dom/server";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  type PageForgeDevice,
  type PageForgeSectionNode,
  pageForgeSectionDraftSchema,
} from "@internal/types/page";

import { id } from "../__mocks__/fixtures";
import { searchLayouts } from "../catalog/sections/search-layouts";
import { ComposedSection } from "./ComposedSection";

type Card = Extract<PageForgeSectionNode, { kind: "card" }>;
function card(n: number, title: string, description: string, extra: Partial<Card> = {}): Card {
  return { description, id: id(n), kind: "card", title, ...extra };
}
function preview(children: Card[], device?: PageForgeDevice, language = "en") {
  const section = pageForgeSectionDraftSchema.parse({
    document: {
      content: [
        { children, collection: "filtered-index", id: id(2), kind: "group", layout: "stack" },
      ],
      header: { title: "News" },
      kind: "composition",
      schemaVersion: 2,
    },
    id: id(1),
  });
  return (
    <ComposedSection
      assetUrl={() => ""}
      collections={[
        {
          entries: [
            { slug: "spring", summary: "Studio life", tags: [], title: "Open day" },
            { slug: "other", summary: "Private draft", tags: [], title: "Unrelated" },
          ],
          kind: "post",
          page: 1,
          slug: "journal",
          tags: [],
          title: "Studio",
          total: 2,
        },
      ]}
      device={device}
      hrefForPage={() => undefined}
      language={language}
      section={section}
      width="contained"
    />
  );
}
function search(value: string) {
  fireEvent.change(screen.getByRole("searchbox"), { target: { value } });
}
describe("Public search", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  it("applies a product gap only to the selected grid and keeps it when filtering", () => {
    function shop(gap?: 8 | 32) {
      const draft = searchLayouts([]).find((entry) => entry.kind === "Filtered shop grid")!.draft;
      const group = draft.document.content[0];
      if (group?.kind !== "group") throw new Error("Missing products");
      group.gap = gap;
      return (
        <ComposedSection
          assetUrl={() => ""}
          hrefForPage={() => undefined}
          section={draft}
          width="contained"
        />
      );
    }
    const { rerender } = render(
      <>
        {shop(32)}
        {shop()}
      </>,
    );
    const gaps = () => screen.getAllByRole("list").map((list) => list.style.gap);
    expect(gaps()).toEqual(["var(--spacing-xl)", ""]);
    fireEvent.change(screen.getAllByRole("searchbox")[0]!, { target: { value: "lamp" } });
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
    expect(gaps()).toEqual(["var(--spacing-xl)", ""]);
    rerender(
      <>
        {shop()}
        {shop(8)}
      </>,
    );
    expect(gaps()).toEqual(["", "var(--spacing-s)"]);
  });

  it("uses only rendered titles, details and visible categories", () => {
    const binding = { collection: "journal", entry: "spring", kind: "post" } as const;
    render(
      preview(
        [
          card(3, "Fallback", "Events", {
            binding: { ...binding, field: "summary" },
            body: "Unpublished copy",
            titleSource: { binding: { ...binding, field: "title" } },
          }),
          card(4, "Release", "Internal", {
            body: "Hidden body",
            card: { showBody: false, showDescription: false },
          }),
          card(5, "Disabled", "Secret", { enabled: false }),
          card(6, "Desktop only", "Old records", { visibility: { phone: false } }),
        ],
        "phone",
      ),
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.queryByText("Internal")).toBeNull();
    expect(screen.queryByText("Old records")).toBeNull();
    search("STUDIO life");
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("Open day")).toBeTruthy();
    for (const term of [
      "fallback",
      "unpublished",
      "hidden",
      "internal",
      "secret",
      "desktop",
      "unrelated",
      "private",
    ]) {
      search(term);
      expect(screen.queryByRole("listitem")).toBeNull();
      expect(screen.getByRole("status").textContent).toContain("No matching results");
    }
  });
  it("does not advertise a desktop-only category before hydration or after resizing", () => {
    const element = preview([
      card(3, "Ceramic", "Objects"),
      card(4, "Print", "Desktop only", { visibility: { phone: false } }),
    ]);
    expect(renderToStaticMarkup(element)).not.toContain("Desktop only");
    let desktop = true;
    const listeners = new Set<() => void>();
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: (_: string, notify: () => void) => listeners.add(notify),
      matches: desktop,
      removeEventListener: (_: string, notify: () => void) => listeners.delete(notify),
    }));
    render(element);
    fireEvent.click(screen.getByRole("button", { name: "Desktop only" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    desktop = false;
    for (const listener of listeners) listener();
    return screen.findByText("Ceramic").then(() => {
      expect(screen.queryByText("Print")).toBeNull();
      expect(screen.queryByText("Desktop only")).toBeNull();
    });
  });
  it("keeps duplicate titles independently selectable and preserves authored order", () => {
    render(preview([card(3, "Print", "Desk"), card(4, "Print", "Home"), card(5, "Lamp", "Desk")]));
    fireEvent.click(screen.getByRole("button", { name: "Desk" }));
    expect(screen.getAllByRole("listitem").map((item) => item.querySelector("[id]")?.id)).toEqual([
      `node-${id(3)}`,
      `node-${id(5)}`,
    ]);
    search("not here");
    expect(screen.queryByRole("list")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });
  it("reports an empty result without controls when no records are visible", () => {
    render(preview([card(3, "Disabled", "Hidden", { enabled: false })]));
    expect(screen.getByRole("status").textContent).toContain("No matching results");
    expect(screen.queryByRole("searchbox")).toBeNull();
  });
});
