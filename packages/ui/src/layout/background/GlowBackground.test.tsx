// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { GlowBackground } from "./Background";

describe("GlowBackground", () => {
  afterEach(cleanup);

  it("renders the aurora effect on a transparent surface by default", () => {
    const { container } = render(<GlowBackground data-testid="glow" />);
    const glow = container.querySelector('[data-slot="background"]');
    expect(glow?.getAttribute("data-effect")).toBe("aurora");
    expect(glow?.className).toContain("bg-transparent");
  });

  it("forwards variant, class names and children", () => {
    const { container, getByText } = render(
      <GlowBackground className="min-h-40" variant="card">
        Content
      </GlowBackground>,
    );
    const glow = container.querySelector('[data-slot="background"]');
    expect(glow?.className).toContain("bg-card");
    expect(glow?.className).toContain("min-h-40");
    expect(getByText("Content")).toBeTruthy();
  });
});
