// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EffectMaterial } from "./EffectMaterial";

describe("EffectMaterial", () => {
  it("draws a hidden, non-interactive layer named after its material", () => {
    const { container } = render(<EffectMaterial material="frosted" />);
    const layer = container.querySelector('[data-slot="effect-material"]');
    expect(layer?.getAttribute("data-material")).toBe("frosted");
    expect(layer?.getAttribute("aria-hidden")).toBe("true");
    expect(layer?.className).toContain("pointer-events-none");
  });

  it("renders nothing for the default none material", () => {
    const { container } = render(<EffectMaterial />);
    expect(container.firstChild).toBeNull();
  });
});
