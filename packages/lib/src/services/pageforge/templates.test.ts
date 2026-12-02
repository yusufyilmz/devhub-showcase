import { describe, expect, it } from "vitest";

import { instantiatePageForgeTemplate, pageForgeStarter } from "./templates";

describe("PageForge starter templates", () => {
  const key = `${pageForgeStarter.id}@${pageForgeStarter.version}`;
  it("remaps different applications to independent drafts and preserves placement order and homepage", () => {
    const input = { choices: ["about"], home: "about", key, title: "A first site" };
    const first = instantiatePageForgeTemplate(input);
    const second = instantiatePageForgeTemplate(input);
    const page = first.pages[0];
    expect(page?.id).toBe(first.settings.homePageId);
    expect(page?.document.placements.map((item) => item.region)).toEqual(["main", "aside"]);
    expect(page?.document.placements[0]?.sectionId).toBe(page?.sections[0]?.id);
    expect(page?.id).not.toBe(second.pages[0]?.id);
    expect(page?.sections[0]?.id).not.toBe(second.pages[0]?.sections[0]?.id);
  });
  it("rejects an unselected homepage and a stale template version", () => {
    const input = { choices: ["about"], home: "intro", key, title: "A first site" };
    expect(() => instantiatePageForgeTemplate(input)).toThrow("valid page selection");
    expect(() => instantiatePageForgeTemplate({ ...input, key: "studio-starter@2" })).toThrow(
      "Unknown starter version",
    );
  });
});
