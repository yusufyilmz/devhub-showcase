// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";

import { type AppearanceRestore, applyDocumentTheme } from "./apply-theme";

const root = () => document.documentElement;

describe("applyDocumentTheme", () => {
  afterEach(() => {
    for (const { name } of [...root().attributes]) root().removeAttribute(name);
  });

  it("leaves mode and accent to a host that manages them itself", () => {
    root().classList.add("dark");
    root().dataset.accent = "host";

    applyDocumentTheme(root(), { preferences: { spacing: "spacious" } }, {});

    expect(root().classList.contains("dark")).toBe(true);
    expect(root().dataset.mode).toBeUndefined();
    expect(root().dataset.accent).toBe("host");
    expect(root().dataset.spacing).toBe("spacious");
  });

  it("removes an attribute again when the choice is gone", () => {
    const restore: AppearanceRestore = {};
    applyDocumentTheme(root(), { preferences: { radius: "pill" }, theme: "platform" }, restore);
    expect(root().dataset.radius).toBe("pill");

    applyDocumentTheme(root(), { preferences: {}, theme: "platform" }, restore);

    expect(root().dataset.radius).toBeUndefined();
    expect(root().dataset.theme).toBe("platform");
  });
});
