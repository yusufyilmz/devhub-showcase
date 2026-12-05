import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { profile } from "@shared/config";

import { Header } from "./Header";

const links = [{ href: "#work", label: "Work" }];

describe("Header", () => {
  it("leads platform pages with the MyDevStudio brand", () => {
    const markup = renderToStaticMarkup(<Header links={links} variant="platform" />);
    expect(markup).toContain('aria-label="MyDevStudio home"');
    expect(markup).toContain('data-variant="platform"');
  });

  it("leads user pages with the owner's wordmark", () => {
    const markup = renderToStaticMarkup(
      <Header homeHref="/alex" links={links} profile={{ ...profile, name: "Alex Morgan" }} />,
    );
    expect(markup).toContain('data-variant="user"');
    expect(markup).toContain('aria-label="Alex Morgan"');
    expect(markup).toContain('href="/alex"');
    expect(markup).toContain("AM");
  });

  it.each([
    ["start", "nav]:me-auto", "justify-start"],
    ["center", "grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]", "justify-center"],
    ["end", "nav]:ms-auto", "justify-end"],
  ] as const)("places the links at %s", (align, row, nav) => {
    const markup = renderToStaticMarkup(<Header align={align} links={links} variant="platform" />);
    expect(markup).toContain(`data-align="${align}"`);
    expect(markup).toContain(row);
    expect(markup).toContain(nav);
  });
});
