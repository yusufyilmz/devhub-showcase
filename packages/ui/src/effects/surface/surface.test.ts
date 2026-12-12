import { describe, expect, it } from "vitest";

import { effectCompositionNames, resolveSurface, surfaceAttributes } from "./surface";

describe("surface effects", () => {
  it("names the five compositions", () => {
    expect(effectCompositionNames).toEqual([
      "editorial",
      "studio-glass",
      "premium-beam",
      "ambient-spotlight",
      "iridescent-accent",
    ]);
  });

  it.each([
    ["editorial", "aurora", "ambient", "translucent", "gradient"],
    ["studio-glass", "mesh", "directional", "glass", "gradient"],
    ["premium-beam", "spotlight", "edge", "frosted", "beam"],
    ["ambient-spotlight", "orbs", "accent", "none", "none"],
    ["iridescent-accent", "mesh", "none", "iridescent", "reflective"],
  ] as const)("resolves %s", (composition, effect, lighting, material, borderEffect) => {
    expect(resolveSurface({ composition })).toEqual({ borderEffect, effect, lighting, material });
  });

  it("lets one explicit choice override the composition", () => {
    expect(resolveSurface({ borderEffect: "none", composition: "premium-beam" })).toMatchObject({
      borderEffect: "none",
      material: "frosted",
    });
    expect(resolveSurface({})).toEqual({
      borderEffect: "none",
      effect: "none",
      lighting: "none",
      material: "none",
    });
  });

  it("opts a beam into looping and leaves the other borders still", () => {
    expect(surfaceAttributes(resolveSurface({ borderEffect: "beam" }))).toMatchObject({
      "data-border-effect": "beam",
      "data-effect-allow-continuous": "1",
    });
    expect(
      surfaceAttributes(resolveSurface({ borderEffect: "gradient" }))[
        "data-effect-allow-continuous"
      ],
    ).toBeUndefined();
  });
});
