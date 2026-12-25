import { describe, expect, it } from "vitest";

import { renderHbs } from "../../shared/render-hbs.ts";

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
});
