import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { PageShell } from "./PageShell";

describe("PageShell", () => {
  it("renders the document with the host's language, classes and attributes", () => {
    const html = renderToStaticMarkup(
      <PageShell
        attributes={{ "data-accent": "cyan", "data-brand": undefined, "data-theme": "paper" }}
        bodyClassName="antialiased"
        className="font-sans"
        lang="tr"
        mode="dark"
        style={{ "--scale-factor": "1.1" }}
      >
        <main />
      </PageShell>,
    );

    expect(html).toMatch(/^<html /);
    expect(html).toContain('class="font-sans dark"');
    expect(html).toContain('data-mode="dark"');
    expect(html).toContain('data-accent="cyan"');
    expect(html).toContain('data-theme="paper"');
    expect(html).not.toContain("data-brand");
    expect(html).toContain('style="--scale-factor:1.1"');
    expect(html).toContain('lang="tr"');
    expect(html).toContain('<body class="antialiased"><main></main></body>');
  });

  it("renders light by default", () => {
    const html = renderToStaticMarkup(
      <PageShell lang="en">
        <main />
      </PageShell>,
    );

    expect(html).toContain('<html data-mode="light" lang="en">');
    expect(html).not.toContain("<script");
  });

  it("runs the boot script first, then adds escaped structured data", () => {
    const html = renderToStaticMarkup(
      <PageShell
        bootScript="window.booted = true;"
        lang="en"
        structuredData={{ name: "</script><b>" }}
      >
        <main />
      </PageShell>,
    );

    expect(html).toContain(
      '<body><script>window.booted = true;</script><script type="application/ld+json">{"name":"\\u003c/script>\\u003cb>"}</script><main></main></body>',
    );
  });

  it("renders a scoped block instead of a document when embedded", () => {
    const html = renderToStaticMarkup(
      <PageShell
        attributes={{ "data-theme": "paper" }}
        bodyClassName="p-md"
        bootScript="window.booted = true;"
        className="font-sans"
        embed
        lang="en"
        mode="dark"
        structuredData={{ name: "Ada" }}
      >
        <main />
      </PageShell>,
    );

    expect(html).toMatch(/^<div [^>]*><main><\/main><\/div>$/);
    expect(html).toContain('class="font-sans dark p-md"');
    expect(html).toContain('data-mode="dark"');
    expect(html).toContain('data-theme="paper"');
    expect(html).toContain('lang="en"');
  });

  it("draws no background unless the host asks for one", () => {
    const html = renderToStaticMarkup(
      <PageShell lang="en">
        <main />
      </PageShell>,
    );

    expect(html).toContain("<body><main></main></body>");
  });

  it("draws the chosen background fixed behind the page", () => {
    const html = renderToStaticMarkup(
      <PageShell background={{ effect: "orbs" }} lang="en">
        <main />
      </PageShell>,
    );

    const layer = html.match(/<body>(<div[^>]*>)/)?.[1];
    expect(layer).toContain('data-page-background=""');
    expect(layer).toContain('aria-hidden="true"');
    expect(layer).toContain("fixed!");
    expect(layer).toContain("-z-10");
    expect(html).toContain('data-background-effect="orbs"');
    expect(html).toContain("</div><main></main></body>");
  });

  it("keeps the background inside an embedded frame", () => {
    const html = renderToStaticMarkup(
      <PageShell background={{ effect: "grain" }} embed lang="en">
        <main />
      </PageShell>,
    );

    expect(html.match(/^<div[^>]*>/)?.[0]).toContain('class="relative isolate"');
  });

  it("leaves the colour mode to the host page when embedded without one", () => {
    const html = renderToStaticMarkup(
      <PageShell embed lang="en">
        Content
      </PageShell>,
    );

    expect(html).not.toContain("data-mode");
  });
});
