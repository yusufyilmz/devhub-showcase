import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./ProfileEditor.tsx", import.meta.url), "utf8");

describe("ProfileEditor module graph", () => {
  it("keeps the initial editor clear of the full section and portfolio barrels", () => {
    expect(source).not.toContain("ui/src/sections");
    expect(source).toContain('import("@internal/pageforge/portfolio/appearance")');
    expect(source).toContain('import("../google-import/GoogleImportEditor")');
    expect(source).not.toContain('from "@internal/pageforge/portfolio/ui"');
    expect(source).toContain('from "@internal/pageforge/portfolio/editor"');
    expect(source).toContain('from "@internal/pageforge/portfolio/preview"');
  });

  it("dynamically imports the inactive studio editor tabs", () => {
    for (const component of [
      "AiAssistantEditor",
      "AiProfileEditor",
      "AppearanceEditor",
      "CvImportEditor",
      "CvSettingsEditor",
      "CustomSectionsEditor",
      "GoogleImportEditor",
      "LayoutEditor",
      "LanguageSettingsEditor",
      "PortfolioSetup",
      "PrivateCvVersions",
      "OwnerRevisionHistory",
      "FieldVisibilityEditor",
      "SectionSettingsEditor",
      "SectionsSettings",
    ]) {
      expect(source).toContain(`const ${component} = dynamic(`);
    }
    expect(source).toContain('import("@internal/pageforge/portfolio/section-editors")');
    expect(source).toContain('import("@internal/pageforge/portfolio/field-visibility")');
    expect(source).toContain('import("@internal/pageforge/portfolio/language-settings")');
    expect(source).toContain("{ loading: () => null }");
  });
});
