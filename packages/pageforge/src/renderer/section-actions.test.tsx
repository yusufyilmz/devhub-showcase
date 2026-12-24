// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import type { PageForgeSectionDraft } from "@internal/types/page";

import { id } from "../__mocks__/fixtures";
import { readSection, serializeSection } from "../document/sections/documents";
import { ComposedSection } from "./ComposedSection";

function preview({
  header,
  footer,
  content = [],
}: Partial<Pick<PageForgeSectionDraft["document"], "header" | "footer" | "content">>) {
  const section = readSection(
    serializeSection({
      document: { content, footer, header, kind: "composition", schemaVersion: 2 },
      id: id(1),
    }),
  );
  return render(
    <ComposedSection
      assetUrl={() => ""}
      hrefForPage={() => undefined}
      section={section}
      width="contained"
    />,
  );
}
const link = {
  destination: { anchor: "studio", type: "anchor" },
  id: id(2),
  label: "Visit",
  newTab: true,
} as const;

describe("Authored section regions", () => {
  afterEach(cleanup);
  it.each(["grid", "stack", "row"] as const)("preserves independent links in %s", (layout) => {
    const { container } = preview({
      content: [
        {
          id: id(10),
          items: [link, { ...link, id: id(4), label: "Details" }],
          kind: "links",
          layout,
        },
      ],
      footer: { links: [{ ...link, id: id(5), label: "Contact" }], linksLayout: layout },
    });
    const sets = container.querySelectorAll(`[data-links-layout="${layout}"]`);
    expect(sets.length).toBe(2);
    expect([...container.querySelectorAll("a")].map((el) => el.textContent)).toEqual([
      "Visit",
      "Details",
      "Contact",
    ]);
  });
  it("preserves heading style, ordered actions and independent footer links", () => {
    const { container, getByRole } = preview({
      footer: {
        actions: [{ ...link, id: id(7), kind: "button", label: "Hidden" }],
        links: [{ ...link, id: id(8), label: "Contact" }],
        showActions: false,
      },
      header: {
        actions: [
          { ...link, kind: "studio-button", size: "lg", style: "outline" },
          { id: id(3), items: [{ ...link, id: id(4), label: "Learn" }], kind: "quick-links" },
          {
            id: id(5),
            items: [{ ...link, disabled: true, id: id(6), kind: "button", label: "Unavailable" }],
            kind: "action-group",
          },
        ],
        arrangement: "stack",
        layout: "responsive",
        level: 3,
        title: "Open day",
        variant: "display-lg",
      },
    });
    const h = getByRole("heading", { level: 3, name: "Open day" });
    expect(h.closest('[data-heading-layout="responsive"]')).toBeTruthy();
    expect(h.getAttribute("data-heading-variant")).toBe("display-lg");
    const btn = getByRole("link", { name: "Visit" });
    expect(btn.getAttribute("data-variant")).toBe("outline");
    expect(btn.getAttribute("data-size")).toBe("lg");
    expect(btn.getAttribute("rel")).toBe("noopener noreferrer");
    expect(btn.closest('[data-layout="stacked"]')).toBeTruthy();
    expect(getByRole("link", { name: "Learn" }).closest('[data-slot="quick-links"]')).toBeTruthy();
    expect(getByRole("button", { name: "Unavailable" }).hasAttribute("disabled")).toBe(true);
    expect([...container.querySelectorAll("a,button")].map((el) => el.textContent)).toEqual([
      "Visit",
      "Learn",
      "Unavailable",
      "Contact",
    ]);
    expect(container.querySelector("a button,button a,a a")).toBeNull();
  });
  it("omits empty and unresolvable regions", () => {
    const { container } = preview({
      footer: { links: [{ ...link, destination: { pageId: id(11), type: "page" } }] },
      header: { showActions: true },
    });
    expect(container.querySelector("footer")).toBeNull();
    expect(container.querySelector("section")?.children.length).toBeLessThanOrEqual(1);
  });
});
