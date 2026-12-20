// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { AssistantGlyph } from "./AssistantGlyph";

describe("AssistantGlyph", () => {
  afterEach(cleanup);

  it("renders a decorative 15px sparkles mark in the primary colour", () => {
    const { container } = render(<AssistantGlyph />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.getAttribute("width")).toBe("15");
    expect(svg?.getAttribute("class")).toContain("text-primary");
  });

  it("accepts a size override and extra classes", () => {
    const { container } = render(<AssistantGlyph className="mt-1" size={20} />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("width")).toBe("20");
    expect(svg?.getAttribute("class")).toContain("mt-1");
  });
});
