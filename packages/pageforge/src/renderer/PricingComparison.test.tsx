import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import type { PageForgeDevice } from "@internal/types/page";

import { createSectionCatalog } from "../catalog/sections/catalog";
import { applySectionCommands } from "../document/sections/commands";
import { readSection, serializeSection } from "../document/sections/documents";
import { ComposedSection } from "./ComposedSection";

function plans(name = "Workshop comparison") {
  const section = createSectionCatalog([]).find((entry) => entry.kind === name)?.draft;
  const group = section?.document.content[0];
  if (!section || group?.kind !== "group") throw new Error("Missing comparison");
  function html(device?: PageForgeDevice) {
    if (!section) throw new Error("Missing section");
    return renderToStaticMarkup(
      <ComposedSection
        assetUrl={(id) => id}
        device={device}
        hrefForPage={() => undefined}
        section={readSection(serializeSection(section))}
        tools={
          device
            ? { block: (node) => <button type="button">Edit {node.id}</button>, split: () => null }
            : undefined
        }
        width="contained"
      />,
    );
  }
  return { group, html, section };
}

describe("Editable offer comparison", () => {
  it("preserves price, period, feature states and block tools through layout changes", () => {
    const { section, group, html } = plans();
    const result = html("phone");
    expect(result).toContain("€280 · per team");
    expect(result).toContain("€520 · per team");
    expect(result).toContain("Up to 6");
    expect(result).toContain("Included");
    expect(result).toContain("Not included");
    expect(result).toContain("Unspecified");
    expect(result).toContain('href="https://example.test/essentials"');
    expect(result).toContain(`Edit ${group.children[0]?.id}`);
    expect(result.match(/data-featured-offer="true"/g)).toHaveLength(1);
    const saved = applySectionCommands(
      section,
      (["packages", "comparison"] as const).map((collection) => ({
        id: group.id,
        settings: { collection, layout: group.layout },
        type: "layout" as const,
      })),
    );
    expect(readSection(serializeSection(saved))).toEqual(section);
  });
  it("omits restricted offers, hidden details, disabled action URLs and empty rows", () => {
    const { group, html } = plans();
    const [first, second] = group.children;
    if (first?.kind !== "service" || second?.kind !== "service") throw new Error("Missing offers");
    first.visibility = { phone: false };
    first.details = ["Private extra"];
    expect(html()).not.toContain("Private extra");
    expect(html("phone")).not.toContain("Essentials");
    expect(html("desktop")).toContain("Private extra");
    first.enabled = false;
    second.card = { ...second.card, showBody: false, showDescription: false };
    expect(html("desktop")).not.toMatch(/Private extra|Workshop materials|€520|example.test/);
    const tickets = plans("Tickets").html();
    expect(tickets).toContain("Sold out");
    expect(tickets).not.toContain("https://example.test/tickets/early");
  });
});
