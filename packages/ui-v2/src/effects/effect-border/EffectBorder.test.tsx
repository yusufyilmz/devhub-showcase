// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EffectBorder } from "./EffectBorder";

describe("EffectBorder", () => {
  it("draws a hidden, non-interactive overlay named after its effect", () => {
    const { container } = render(<EffectBorder effect="beam" />);
    const layer = container.querySelector('[data-slot="effect-border"]');
    expect(layer?.getAttribute("data-border-effect")).toBe("beam");
    expect(layer?.getAttribute("aria-hidden")).toBe("true");
    expect(layer?.className).toContain("pointer-events-none");
  });

  it("renders nothing for the default none effect", () => {
    const { container } = render(<EffectBorder />);
    expect(container.firstChild).toBeNull();
  });
});
