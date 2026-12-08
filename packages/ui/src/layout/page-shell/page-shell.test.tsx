import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it, vi } from "vitest";

import { PageShell } from "./page-shell";

vi.mock("../../customizers/mouse-circle", () => ({ MouseCircle: () => null }));
vi.mock("../../providers", () => ({
  PageProviders: ({ children }: { children: ReactNode }) => children,
}));

describe("PageShell", () => {
  it("renders a dark Platform first paint only when the host sets those defaults", () => {
    const appearance = { accent: "cyan", defaultTheme: "dark" } as const;
    const platform = renderToStaticMarkup(
      <PageShell
        appearance={appearance}
        defaultBrand="platform"
        defaultTheme="dark"
        documentLanguage="en"
      >
        <main />
      </PageShell>,
    );
    const website = renderToStaticMarkup(
      <PageShell appearance={appearance} documentLanguage="en" portfolioTheme="studio">
        <main />
      </PageShell>,
    );
    expect(platform).toContain('class="dark"');
    expect(platform).toContain('data-brand="platform"');
    expect(platform).toContain('data-theme="dark"');
    expect(website).toContain('data-theme="light"');
    expect(website).not.toContain('data-brand="platform"');
    expect(website).toContain('data-portfolio-theme="studio"');
  });

  it("runs the theme script first in body, followed by structured data", () => {
    const html = renderToStaticMarkup(
      <PageShell
        appearance={{ accent: "cyan", defaultTheme: "dark" }}
        documentLanguage="en"
        structuredData={{ name: "Ada" }}
      >
        <main />
      </PageShell>,
    );
    const body = html.slice(html.indexOf("<body"));

    expect(body).toMatch(/^<body[^>]*><script>\(\(\) => \{/);
    expect(body).toContain('<script type="application/ld+json">{"name":"Ada"}</script><main>');
  });
});
