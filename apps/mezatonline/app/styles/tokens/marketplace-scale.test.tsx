import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { PageTitle } from "../../components/page-title";
import { ShellLayout, shellWidthClassName } from "../../layout/page/shell-layout";
import { SectionFrame } from "../../sections/section/section-frame";
import { SectionHeading } from "../../sections/section/section-heading";

const tokens = ["typography.css", "primitives.css", "appearance.css"]
  .map((name) => readFileSync(new URL(`./${name}`, import.meta.url), "utf8"))
  .join("\n");

const required = [
  "--type-display",
  "--type-section",
  "--type-body",
  "--type-meta",
  "--layout-gutter",
  "--layout-max",
  "--section-space",
  "--radius-card",
  "--radius-hero",
  "--hero-foreground",
  "--hero-heading",
  "--hero-muted",
  "--hero-panel",
  "--hero-scrim",
  "--breakpoint-md",
  "--breakpoint-lg",
];

describe("marketplace type and spacing tokens", () => {
  it("defines the commerce scale, hero contrast colors, and breakpoints", () => {
    for (const name of required) expect(tokens).toContain(`${name}:`);
    expect(tokens).toContain("--hero-heading: var(--foreground)");
    expect(tokens).not.toContain("--hero-heading: var(--primary)");
  });

  it("uses those tokens for page titles, sections, and the shared shell", () => {
    const title = renderToStaticMarkup(createElement(PageTitle, null, "Auctions"));
    const heading = renderToStaticMarkup(
      createElement(SectionHeading, {
        id: "lots",
        level: 2,
        title: "Live lots",
      }),
    );
    const frame = renderToStaticMarkup(createElement(SectionFrame, { width: "bleed" }, "Lots"));
    const shell = renderToStaticMarkup(<ShellLayout title="Account">Body</ShellLayout>);
    expect(title).toContain("var(--type-display)");
    expect(heading).toContain("var(--type-section)");
    expect(frame).toContain("var(--section-space)");
    expect(frame).toContain("var(--layout-gutter)");
    expect(shell).toContain("var(--layout-max)");
    expect(shellWidthClassName).not.toContain("721px");
    expect(shell).not.toContain("27px");
  });
});
