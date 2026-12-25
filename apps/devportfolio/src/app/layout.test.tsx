import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it, vi } from "vitest";

import RootLayout from "./layout";

vi.mock(import("next/font/local"), () => ({ default: () => ({ variable: "font" }) as any }));
vi.mock(import("next/headers"), () => ({ cookies: async () => ({ get: () => undefined }) as any }));
vi.mock(import("@/utils/locale"), () => ({ getLocale: async () => "tr" }));

describe("MyDevPortfolio root layout", () => {
  it("frames every page in one main, with a skip link in the page language", async () => {
    const html = renderToStaticMarkup(await RootLayout({ children: <h1>Portfolyo</h1> }));

    expect(html.match(/<main\b/g)).toHaveLength(1);
    expect(html).toMatch(/<main[^>]* id="page-content"[^>]*><h1>Portfolyo<\/h1><\/main>/);
    expect(html).toContain('<html data-accent="cyan"');
    expect(html).toContain("İçeriğe geç");
  });

  it("keeps the header above the main, so the skip link passes it", async () => {
    const html = renderToStaticMarkup(
      await RootLayout({ children: <h1>Portfolyo</h1>, header: <nav>Menü</nav> }),
    );

    expect(html).toMatch(/<nav>Menü<\/nav><main /);
  });
});
