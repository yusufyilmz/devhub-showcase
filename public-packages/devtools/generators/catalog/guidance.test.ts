import { describe, expect, it } from "vitest";

import { renderHbs } from "../../shared/render-hbs.ts";
import { packageGuidance } from "./guidance.ts";

describe("catalog handlebars template", () => {
  it("renders the shared lookup guide and keeps package guidance", () => {
    const rendered = renderHbs(
      "# {{title}}\n\nQuery `{{query}}` for {{name}}.{{#if guidance}}\n\n{{{guidance}}}{{/if}}\n",
      {
        guidance: "Use the logger export.",
        name: "@internal/utils",
        query: "logger",
        title: "Utils catalog",
      },
    );
    expect(rendered).toContain("Query `logger` for @internal/utils.");
    expect(rendered).toContain("Use the logger export.");
  });

  it("keeps literal template examples inside inserted guidance", () => {
    const example = "Write `{{query}}` in your template.";
    expect(
      renderHbs("{{{guidance}}} Query: {{query}}", { guidance: example, query: "logger" }),
    ).toBe(`${example} Query: logger`);
  });

  it("drops the shared lookup block when recovering package guidance", () => {
    const guidance = packageGuidance(
      '<!-- Generated from catalog.template.md -->\n\n# Utils catalog\n\n> **AI lookup guide:** run lookup catalog "logger".\n\nLogging helpers.\n\n## Generated package reference\n\n| Import |\n',
    );
    expect(guidance).toBe("Logging helpers.");
  });

  it("preserves prose that mentions the generated heading in a CRLF catalog", () => {
    const prose = "See `## Generated package reference` for the generated tables.";
    const existing = [
      "<!-- Generated from catalog.template.md -->",
      "",
      "# Utils catalog",
      "",
      prose,
      "",
      "## Generated package reference",
      "",
      "| Import |",
    ].join("\r\n");
    expect(packageGuidance(existing)).toBe(prose);
  });
});
