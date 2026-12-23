// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { FeatureBlock } from "./FeatureBlock";
import { FeatureVisual } from "./FeatureVisual";

const card = {
  brief: "Arrange pages.",
  details: "Publish when ready.",
  id: "studio-pageforge",
  label: "PageForge",
  title: "Build a site",
};

describe("FeatureBlock", () => {
  afterEach(cleanup);

  it("names the region and numbers each card", () => {
    render(<FeatureBlock cards={[card]} headingId="features" title="One studio" />);
    expect(screen.getByRole("region", { name: "One studio" })).toBeTruthy();
    expect(screen.getByText("01 / PageForge")).toBeTruthy();
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("links from a card only when it has a destination", () => {
    render(
      <FeatureBlock
        cards={[{ ...card, link: { href: "/sites", label: "View PageForge" } }]}
        headingId="features"
        title="One studio"
      />,
    );
    expect(
      screen.getByRole("link", { hidden: true, name: "View PageForge" }).getAttribute("href"),
    ).toBe("/sites");
  });

  it.each([
    { kind: "editor", sections: ["Hero", "Work"] },
    { kind: "document", label: "CV" },
    { kind: "themes", themes: ["studio", "paper"] },
    { items: ["Blog"], kind: "chips" },
    { items: ["09:00 Class"], kind: "agenda" },
    { base: "example.com/", kind: "address", label: "Draft", path: "mira" },
  ] as const)("keeps the $kind visual out of the accessibility tree", (visual) => {
    const { container } = render(<FeatureVisual {...visual} />);
    expect(container.firstElementChild?.getAttribute("aria-hidden")).toBe("true");
  });
});
