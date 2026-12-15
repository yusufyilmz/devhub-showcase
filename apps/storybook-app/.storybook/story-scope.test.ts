import { matchesGlob } from "node:path";

import { describe, expect, it } from "vitest";

import { previewStylesheet, storyGlobs } from "./story-scope";

const current = "../../../packages/ui/src/chat/chat-window/ChatWindow.stories.tsx";
const legacy = "../../../packages/ui_old/src/chat/StudioChatScreen.stories.tsx";
const welcome = "../src/stories/welcome.stories.tsx";
const guide = "../src/stories/pageforge-guide.stories.tsx";
const live =
  "../../../apps/my-dev-studio/src/features/pageforge/site-builder/SitesView.stories.tsx";
const portfolio =
  "../../../apps/my-dev-studio/src/features/portfolios/public/engineer/EngineerPage.stories.tsx";
const mixed = "../src/stories/migration-qa.stories.tsx";
const sections = "../src/stories/section-library.stories.tsx";
const effects = "../src/stories/effects.stories.tsx";
const catalog = "../src/stories/pageforge-mockups/SectionCatalog.stories.tsx";
const builder = "../src/stories/pageforge-mockups/PageForge.stories.tsx";
const services = "../src/stories/pageforge-mockups/services-composition.stories.tsx";
const studio = "../../../apps/my-dev-studio/src/features/studio-home/StudioHome.stories.tsx";
const fixtures = [
  current,
  legacy,
  welcome,
  guide,
  live,
  portfolio,
  mixed,
  sections,
  effects,
  catalog,
  builder,
  services,
  studio,
];

function selected(scope?: string) {
  return fixtures.filter((file) => storyGlobs(scope).some((glob) => matchesGlob(file, glob)));
}

describe("Storybook discovery", () => {
  it("uses one foundation for each scope, including the snapshot build", () => {
    expect(previewStylesheet("current")).toBe("./preview.css");
    expect(previewStylesheet("ui")).toBe("./preview.css");
    expect(previewStylesheet("old")).toBe("./legacy/preview.css");
    expect(previewStylesheet("combined")).toBe("./legacy/preview.css");
    expect(previewStylesheet()).toBe("./preview.css");
  });

  it("isolates each local library and its compatible examples", () => {
    expect(selected("current")).toEqual([
      current,
      welcome,
      guide,
      live,
      portfolio,
      effects,
      catalog,
      builder,
      services,
    ]);
    expect(selected("old")).toEqual([
      legacy,
      welcome,
      guide,
      live,
      portfolio,
      mixed,
      sections,
      effects,
      catalog,
      builder,
      services,
      studio,
    ]);
  });

  it("keeps the combined test suite and the UI-only snapshot build", () => {
    expect(selected()).toEqual([
      current,
      welcome,
      guide,
      live,
      portfolio,
      effects,
      catalog,
      builder,
      services,
    ]);
    expect(selected("combined")).toEqual(fixtures);
    expect(selected("ui")).toEqual([current]);
  });
});
