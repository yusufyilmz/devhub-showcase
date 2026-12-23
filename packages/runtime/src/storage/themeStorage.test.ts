// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";

import { themeBootstrapScript } from "./themeStorage";

describe("theme bootstrap script", () => {
  afterEach(() => {
    delete document.documentElement.dataset.portfolioTheme;
    delete document.documentElement.dataset.appearanceDefaults;
  });

  it("selects a saved portfolio theme by attribute and leaves its values to CSS", () => {
    const root = document.documentElement;
    const script = themeBootstrapScript("light", {
      themePreferences: { "portfolio-theme": "paper" },
    });
    new Function(script)();
    expect(root.dataset.portfolioTheme).toBe("paper");
    expect(root.style.cssText).not.toContain("--portfolio-");
  });
});
