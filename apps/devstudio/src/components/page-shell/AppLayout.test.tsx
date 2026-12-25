import { runInNewContext } from "node:vm";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it, vi } from "vitest";

import { themeStorage } from "@/features/account/theme-storage";

import { AppLayout } from "./AppLayout";

describe("AppLayout", () => {
  it("renders a dark Platform first paint only when the host sets those defaults", () => {
    const appearance = { accent: "cyan", defaultTheme: "dark" } as const;
    const platform = renderToStaticMarkup(
      <AppLayout
        appearance={appearance}
        defaultMode="dark"
        defaultTheme="platform"
        documentLanguage="en"
      >
        <div data-content />
      </AppLayout>,
    );
    const website = renderToStaticMarkup(
      <AppLayout appearance={appearance} documentLanguage="en" portfolioTheme="studio">
        <div data-content />
      </AppLayout>,
    );
    expect(platform).toContain('class="dark"');
    expect(platform).toContain('data-theme="platform"');
    expect(platform).not.toContain('data-brand="platform"');
    expect(platform).toContain('data-mode="dark"');
    expect(website).toContain('data-mode="light"');
    expect(website).not.toContain('data-theme="platform"');
    expect(website).toContain('data-portfolio-theme="studio"');
  });

  it("applies the signed-in theme before hydration instead of an older browser theme", () => {
    const html = renderToStaticMarkup(
      <AppLayout
        accountTheme={{
          activeMode: "dark",
          themePreferences: { brand: null, spacing: "spacious" },
        }}
        appearance={{ accent: "cyan", defaultTheme: "light" }}
        defaultMode="light"
        defaultTheme="platform"
        documentLanguage="en"
      >
        <div data-content />
      </AppLayout>,
    );
    const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
    const attributes = new Map([["data-theme", "platform"]]);
    const root = {
      classList: { toggle: vi.fn() },
      dataset: { accent: "cyan", theme: "platform" } as Record<string, string>,
      getAttribute: (name: string) => attributes.get(name) ?? null,
      removeAttribute: (name: string) => attributes.delete(name),
      setAttribute: (name: string, value: string) => attributes.set(name, value),
    };
    expect(script).toBeDefined();
    runInNewContext(script ?? "", {
      document: { documentElement: root },
      localStorage: {
        getItem: () =>
          JSON.stringify({
            state: { activeMode: "light", themePreferences: { brand: "aqua", spacing: "compact" } },
            version: themeStorage.version,
          }),
      },
    });
    expect(root.dataset.mode).toBe("dark");
    expect(root.dataset.accent).toBe("cyan");
    expect(root.dataset.theme).toBe("platform");
    expect(attributes.get("data-spacing")).toBe("spacious");
  });

  it("frames the page once, with the header and footer outside the only main", () => {
    const html = renderToStaticMarkup(
      <AppLayout
        appearance={{ accent: "cyan", defaultTheme: "light" }}
        documentLanguage="tr"
        footer={<footer>Bottom</footer>}
        header={<header>Top</header>}
        skipLabel="İçeriğe geç"
      >
        <div data-content />
      </AppLayout>,
    );

    expect(html.match(/<main/g)).toHaveLength(1);
    expect(html).toContain('href="#page-content"');
    expect(html).toContain("İçeriğe geç</a>");
    expect(html.indexOf("<header>")).toBeLessThan(html.indexOf("<main"));
    expect(html.indexOf("<footer>")).toBeGreaterThan(html.indexOf("</main>"));
  });

  it("runs the theme script first in body, followed by structured data", () => {
    const html = renderToStaticMarkup(
      <AppLayout
        appearance={{ accent: "cyan", defaultTheme: "dark" }}
        documentLanguage="en"
        structuredData={{ name: "Ada" }}
      >
        <div data-content />
      </AppLayout>,
    );
    const body = html.slice(html.indexOf("<body"));

    expect(body).toMatch(/^<body[^>]*><script>\(\(\) => \{/);
    expect(body).toMatch(
      /<script type="application\/ld\+json">\{"name":"Ada"\}<\/script>.*<div data-content/,
    );
  });
});
