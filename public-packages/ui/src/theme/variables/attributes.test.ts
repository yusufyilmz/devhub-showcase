import { describe, expect, it } from "vitest";

import { appearanceAttributes } from "./attributes";

describe("appearanceAttributes", () => {
  it("maps settings to selectors and style variables", () => {
    const { attributes, style } = appearanceAttributes({
      companion: "orange",
      container: "large",
      "effect-allow-motion": "0",
      "effect-glow-blur": "20px",
      scale: "110",
      theme: "ink",
    });

    expect(attributes).toEqual({
      "data-companion": "orange",
      "data-container-size": "large",
      "data-effect-allow-motion": "0",
      "data-effect-glow-blur": "20px",
      "data-scale": "110",
    });
    expect(style).toEqual({
      "--companion-accent": "var(--clr-orange-600)",
      "--effect-glow-blur": "20px",
      "--scale-factor": "1.1",
    });
  });
});
