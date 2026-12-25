import { describe, expect, it } from "vitest";

import { pageForgeRetiredStarters } from "./retired-starters";
import {
  instantiatePageForgeTemplate,
  pageForgeAcceptedStarters,
  pageForgeStarters,
  pageForgeTemplateKey,
} from "./templates";

const changed = { "local-service": 2, portfolio: 3, "restaurant-menu": 3, "service-event": 2 };

describe("PageForge starter versions", () => {
  it("shows the current version of each changed starter in the gallery", () => {
    for (const [id, version] of Object.entries(changed)) {
      const shown = pageForgeStarters.filter((starter) => starter.id === id);
      expect(shown.map(pageForgeTemplateKey)).toEqual([`${id}@${version}`]);
    }
  });

  it("keeps retired versions accepted so retries of old keys still resolve", () => {
    for (const starter of pageForgeRetiredStarters) {
      expect(pageForgeAcceptedStarters.map(pageForgeTemplateKey)).toContain(
        pageForgeTemplateKey(starter),
      );
      expect(pageForgeStarters.map(pageForgeTemplateKey)).not.toContain(
        pageForgeTemplateKey(starter),
      );
    }
  });

  it("instantiates every page of every accepted starter with the server schema", () => {
    for (const starter of pageForgeAcceptedStarters) {
      const choices = starter.pages.map(({ key }) => key);
      const home = choices[0] ?? "";
      expect(() =>
        instantiatePageForgeTemplate({
          choices,
          home,
          key: pageForgeTemplateKey(starter),
          title: "Fictional studio",
        }),
      ).not.toThrow();
    }
  });

  it("stores the chosen look as the site appearance brand", () => {
    const site = instantiatePageForgeTemplate({
      choices: ["intro"],
      home: "intro",
      key: "studio-starter@1",
      look: "calm",
      title: "Fictional studio",
    });
    expect(site.settings.appearance).toEqual({ brand: "aqua" });
  });

  it("leaves appearance unset when no look is chosen", () => {
    const site = instantiatePageForgeTemplate({
      choices: ["intro"],
      home: "intro",
      key: "studio-starter@1",
      title: "Fictional studio",
    });
    expect(site.settings.appearance).toBeUndefined();
  });

  it("rejects a look outside the closed list", () => {
    expect(() =>
      instantiatePageForgeTemplate({
        choices: ["intro"],
        home: "intro",
        key: "studio-starter@1",
        look: "neon" as never,
        title: "Fictional studio",
      }),
    ).toThrow("Unknown look");
  });
});
