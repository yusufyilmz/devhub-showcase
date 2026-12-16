import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { PortfolioSources } from "./PortfolioSources";

describe("Portfolio sources", () => {
  it("only renders links to published portfolio sections", () => {
    const markup = renderToStaticMarkup(
      <PortfolioSources
        sources={[
          { href: "/alex#work", label: "Work" },
          { href: "/studio/draft#work", label: "Private draft" },
          { href: "//example.test/#work", label: "External source" },
        ]}
      />,
    );

    expect(markup).toContain("<nav");
    expect(markup).toContain('aria-label="Published portfolio sources"');
    expect(markup).toContain('href="/alex#work"');
    expect(markup).not.toContain("Private draft");
    expect(markup).not.toContain("External source");
  });
});
