// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CTABlock } from "./CTABlock";

describe("CTABlock", () => {
  afterEach(cleanup);

  it("adds the entrance motion only when opted in", () => {
    const name = "Have a project in mind?";
    const { rerender } = render(<CTABlock headingId="cta" title={name} />);
    expect(screen.getByRole("region", { name }).classList.contains("motion-reveal")).toBe(false);
    rerender(<CTABlock entrance headingId="cta" title={name} />);
    expect(screen.getByRole("region", { name }).classList.contains("motion-reveal")).toBe(true);
  });

  it("gives the standard block the live primary wash and a primary eyebrow", () => {
    render(<CTABlock eyebrow="Next step" headingId="cta" title="Ready?" />);
    const region = screen.getByRole("region", { name: "Ready?" });
    expect(region.className).toContain("from-primary/10");
    expect(screen.getByText("Next step").className).toContain("text-primary");
  });

  it("draws the decorative arrow glyph only on landing blocks", () => {
    const { container, rerender } = render(<CTABlock headingId="cta" title="Ready?" />);
    expect(container.querySelector('[data-slot="cta-glyph"]')).toBeNull();
    rerender(<CTABlock headingId="cta" title="Ready?" variant="landing" />);
    const glyph = container.querySelector('[data-slot="cta-glyph"]');
    expect(glyph?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByRole("region", { name: "Ready?" }).className).toContain("bg-radial");
  });
});
