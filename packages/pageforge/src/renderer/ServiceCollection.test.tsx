import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import type { PageForgeDevice } from "@internal/types/page";

import { createSectionCatalog } from "../catalog/sections/catalog";
import { ComposedSection } from "./ComposedSection";

function sample() {
  const section = createSectionCatalog([]).find(({ kind }) => kind === "Pricing")?.draft;
  const group = section?.document.content[0];
  if (!section || group?.kind !== "group") throw new Error("Missing services");
  function render(device?: PageForgeDevice) {
    if (!section) throw new Error("Missing services");
    return renderToStaticMarkup(
      <ComposedSection
        assetUrl={(id) => `/images/${id}`}
        device={device}
        hrefForPage={() => undefined}
        section={section}
        tools={
          device
            ? {
                block: (node) => <button type="button">Edit {node.id}</button>,
                split: () => "Resize",
              }
            : undefined
        }
        width="contained"
      />,
    );
  }
  return { group, render };
}

describe("Service collection preview", () => {
  it("uses the same accessible service titles and price details in the editor and public render", () => {
    const { group, render } = sample();
    for (const collection of [
      "accordion",
      "tabs",
      "carousel",
      "numbered",
      "index",
      "list",
      "gallery",
      "packages",
    ] as const) {
      group.collection = collection;
      for (const device of [undefined, "desktop"] as const) {
        const html = render(device);
        expect(html).toContain(`data-collection="${collection}"`);
        expect(html).toContain("Spot illustration");
        expect(html).toContain("€250");
        expect(html).toContain("<li>One concept</li>");
        expect(html).toContain('href="https://example.com/commissions/spot"');
        expect(html).not.toContain("Resize");
        expect(html.includes(`Edit ${group.children[0]?.id}`)).toBe(!!device);
        if (collection === "index") expect(html).toContain(`href="#node-${group.children[0]?.id}"`);
      }
    }
  });

  it("never associates hidden service labels with a visible sibling", () => {
    const { group, render } = sample();
    const [first, second] = group.children;
    if (!first || !second) throw new Error("Missing items");
    first.visibility = { phone: false };
    for (const collection of ["tabs", "carousel", "accordion", "numbered", "index"] as const) {
      group.collection = collection;
      expect(render("desktop")).toContain("Spot illustration");
      expect(render("phone")).not.toContain("Spot illustration");
      expect(render("phone")).toContain("Cover illustration");
      expect(render()).not.toContain("Spot illustration");
    }
    second.enabled = false;
    expect(render("phone")).not.toContain("Cover illustration");
    expect(render()).not.toContain("Cover illustration");
  });
});
