// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { type PageForgeSectionDraft, pageForgeSectionDraftSchema } from "@internal/types/page";

import { ComposedSection } from "./ComposedSection";

const id = (value: number) => `60000000-0000-4000-8000-${String(value).padStart(12, "0")}`;

function show(document: Partial<PageForgeSectionDraft["document"]>) {
  const section = pageForgeSectionDraftSchema.parse({
    document: { content: [], kind: "composition", schemaVersion: 2, ...document },
    id: id(1),
  });
  const view = render(
    <ComposedSection
      assetUrl={() => "/picture.webp"}
      hrefForPage={() => undefined}
      section={section}
      width="contained"
    />,
  );
  return view.container.querySelector("section")!;
}
const header = {
  actions: [
    {
      destination: { type: "external" as const, url: "https://example.com" },
      id: id(2),
      kind: "button" as const,
      label: "Visit",
    },
  ],
  title: "Hearth",
};
const picture = {
  id: id(3),
  kind: "media" as const,
  media: { alt: "A fire", assetId: id(4) },
};

describe("ComposedSection", () => {
  afterEach(cleanup);

  it.each(["primary", "destructive"] as const)(
    "writes readable text on a %s surface",
    (surface) => {
      const scope = show({ background: { surface }, header }).parentElement!;
      expect(scope.style.getPropertyValue("--foreground")).toBe(`var(--${surface}-foreground)`);
      expect(scope.style.color).toBe(`var(--${surface}-foreground)`);
    },
  );

  it("keeps the theme's own text on a quiet surface", () => {
    const scope = show({ background: { surface: "muted" }, header }).parentElement!;
    expect(scope.style.getPropertyValue("--foreground")).not.toContain("muted");
  });

  it("tells the section how its heading is aligned", () => {
    expect(show({ alignment: "center", header }).dataset.alignment).toBe("center");
    expect(screen.getByRole("link", { name: "Visit" })).toBeTruthy();
  });

  it("marks a section that is only a picture", () => {
    expect(show({ content: [picture] }).dataset.picture).toBe("");
    cleanup();
    expect(show({ content: [picture], header }).dataset.picture).toBeUndefined();
  });
});
