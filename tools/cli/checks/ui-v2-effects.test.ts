import { describe, expect, it } from "vitest";

import { codeFlags, figmaGaps, liveFlags, liveGaps, unlisted } from "./ui-v2-effects.ts";

describe("figmaGaps", () => {
  it("reports an effect the code does not have at all", () => {
    expect(figmaGaps(["g", "s:xs"], codeFlags('className="rounded-lg"'))).toEqual({
      manual: [],
      missing: ["gradient", "shadow-xs"],
      size: [],
    });
  });

  it("reports a different shadow size apart from a missing shadow", () => {
    expect(figmaGaps(["s:md"], codeFlags('className="shadow-xs"'))).toEqual({
      manual: [],
      missing: [],
      size: ["shadow-md (code: xs)"],
    });
  });

  it("asks for a manual check when only a custom shadow could cover the size", () => {
    expect(figmaGaps(["s:lg", "shader"], codeFlags("shadow-[0_0_8px_red]")).manual).toEqual([
      "shadow-lg",
      "shader",
    ]);
  });

  it("passes when every effect is present", () => {
    const code = codeFlags(
      "shadow-md backdrop-blur-xl blur-sm inset-shadow-xs bg-linear-to-b transition-colors",
    );
    expect(figmaGaps(["b", "g", "i", "l", "m", "s:md"], code)).toEqual({
      manual: [],
      missing: [],
      size: [],
    });
  });
});

describe("liveGaps", () => {
  it("lists effects the live component has and UI v2 lacks", () => {
    expect(liveGaps(liveFlags("shadow-sm ring-1 shadow-glow"), liveFlags("shadow-sm"))).toEqual([
      "glow",
      "ring",
    ]);
  });
});

describe("unlisted", () => {
  const allow = [{ component: "overlays/lightbox", effect: "shadow-xl", reason: "lg maximum" }];

  it("drops allowlisted effects and keeps the rest", () => {
    expect(unlisted("overlays/lightbox", ["shadow-xl (code: lg)", "motion"], allow)).toEqual([
      "motion",
    ]);
  });

  it("does not apply an entry to another component", () => {
    expect(unlisted("overlays/dialog", ["shadow-xl"], allow)).toEqual(["shadow-xl"]);
  });
});
