import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import type { PageForgeListSection } from "@shared/lib/schemas/pageforge";

import { PageForgeListContent } from "./list-content";

const section: PageForgeListSection = {
  body: "Pick a plan",
  items: [
    { body: "One\nTwo", meta: "€0", title: "Free", url: "https://example.com/free" },
    {
      highlight: true,
      icon: "instagram",
      meta: "€9",
      title: "Pro",
      url: "https://example.com/pro",
    },
  ],
  kind: "list",
  schemaVersion: 1,
};

describe("PageForge list content", () => {
  it("renders pricing with a highlighted plan, included lines and sign-up links", () => {
    const markup = renderToStaticMarkup(
      <PageForgeListContent section={section} variant="pricing" />,
    );
    expect(markup).toContain("Most popular");
    expect(markup).toContain("Two");
    expect(markup).toContain('href="https://example.com/pro"');
  });

  it("localises fixed labels for Turkish sites", () => {
    const markup = renderToStaticMarkup(
      <PageForgeListContent language="tr" section={section} variant="pricing" />,
    );
    expect(markup).toContain("En popüler");
  });

  it("renders link-in-bio buttons with the platform name and an icon", () => {
    const markup = renderToStaticMarkup(<PageForgeListContent section={section} variant="links" />);
    expect(markup).toContain('href="https://example.com/free"');
    expect(markup).toContain(">Pro<");
    expect(markup).toContain("<svg");
  });

  it("renders steps as an ordered list and stats as a description list", () => {
    expect(
      renderToStaticMarkup(<PageForgeListContent section={section} variant="steps" />),
    ).toContain("<ol");
    expect(
      renderToStaticMarkup(<PageForgeListContent section={section} variant="stats" />),
    ).toContain("<dl");
  });

  it("renders nothing for an empty list", () => {
    const markup = renderToStaticMarkup(
      <PageForgeListContent section={{ ...section, body: undefined, items: [] }} variant="faq" />,
    );
    expect(markup).toBe("");
  });
});
