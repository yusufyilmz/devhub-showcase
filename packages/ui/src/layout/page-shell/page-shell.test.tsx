import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it, vi } from "vitest";

import { PageShell } from "./page-shell";

vi.mock("../../customizers/mouse-circle", () => ({ MouseCircle: () => null }));
vi.mock("../../providers", () => ({
  PageProviders: ({ children }: { children: ReactNode }) => children,
}));

describe("PageShell", () => {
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
