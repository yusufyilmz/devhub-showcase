import { describe, expect, it } from "vitest";

import { sourceFindings } from "./source.ts";
import { deadCss } from "./unused-css.ts";

function findings(files: [string, string][], external?: string[], kept: string[] = []) {
  const scanner = deadCss(external, kept);
  for (const [file, text] of files) scanner.add(file, text);
  return scanner.finish().findings;
}

describe("unused CSS", () => {
  it("skips kept names and still reports new ones", () => {
    const css = ".hero, .hero-new { --clr-red-500: red; --other: 1 }";
    expect(findings([["a.css", css]], [], [".hero", "--clr-*"])).toEqual([
      "a.css .hero-new",
      "a.css --other",
    ]);
  });

  it("counts Tailwind utilities as uses of their theme variables", () => {
    const css = `@theme inline {
      --color-card: red; --color-ghost: red; --container-sm: 1rem; --container-lg: 2rem;
      --text-item: 1rem; --text-shadow-md: 0; --radius-2xl: 1rem; --spacing-10: 1rem;
    }`;
    const tsx =
      '<a className="hover:bg-card/50 max-w-sm @lg:flex text-item rounded-t-2xl -mt-10" />';
    expect(
      findings([
        ["theme.css", css],
        ["card.tsx", tsx],
      ]),
    ).toEqual(["theme.css --color-ghost", "theme.css --text-shadow-md"]);
  });

  it("requires a utility that reads the variable's namespace", () => {
    expect(
      findings([
        ["theme.css", ":root { --shadow-card: 0; --color-title: red; }"],
        ["card.tsx", 'const names = ["bg-card", "page-title"];'],
      ]),
    ).toEqual(["theme.css --shadow-card", "theme.css --color-title"]);
  });

  it("counts utilities applied in stylesheets but not those in selectors", () => {
    expect(
      findings([
        ["theme.css", "@theme { --color-card: red; --shadow-2xs: 0; }"],
        ["base.css", "main { @apply bg-card; } main:is(.shadow-2xs) { margin: 0; }"],
      ]),
    ).toEqual(["theme.css --shadow-2xs", "base.css .shadow-2xs"]);
  });

  it("matches names built at runtime without accepting broad prefixes", () => {
    const css =
      ":root { --clr-sand-600: red; --clr-sand-800: red; } .view-grid-team {} .view-old {}";
    /* biome-ignore-start lint/suspicious/noTemplateCurlyInString: The scanner reads template source. */
    const ts = [
      "const color = `var(--clr-${value}-600)`;",
      "const view = `view-grid view-grid-${name}`;",
      "const id = `view-${copy.id}`;",
      "const any = `${a}-${b}`;",
    ].join("\n");
    /* biome-ignore-end lint/suspicious/noTemplateCurlyInString: End of template source. */
    expect(
      findings([
        ["theme.css", css],
        ["view.ts", ts],
      ]),
    ).toEqual(["theme.css .view-old", "theme.css --clr-sand-800"]);
  });

  it("reads variables from CSS modules without listing their classes", () => {
    const files: [string, string][] = [
      ["theme.css", ":root { --size: 1rem; }"],
      ["card.module.css", `.local { width: var(--size); }${"\n".repeat(501)}`],
    ];
    const results = sourceFindings(files);
    expect(results.css?.findings).toEqual([]);
    expect(results["file-size"]?.findings).toEqual([]);
  });

  it("ignores names that only tests or plain words mention", () => {
    expect(
      findings([
        ["theme.css", ":root { --container-2xs: 1rem; } .old {}"],
        ["card.test.tsx", 'expect(node).toHaveClass("old", "max-w-2xs");'],
        ["sizes.ts", 'const sizes = ["2xs"];'],
      ]),
    ).toEqual(["theme.css .old", "theme.css --container-2xs"]);
  });

  it("skips classes owned by configured external libraries", () => {
    expect(findings([["calendar.css", ".rdp-month {} .gone {}"]], ["rdp-"])).toEqual([
      "calendar.css .gone",
    ]);
  });
});
