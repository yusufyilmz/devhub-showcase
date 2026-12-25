import { matchesGlob } from "node:path";

import { describe, expect, it } from "vitest";

import { storyGlobs } from "./story-scope";

const current = "../../../public-packages/ui/src/chat/chat-window/ChatWindow.stories.tsx";
const shell = "../../../apps/devstudio/src/components/page-shell/page-shell.stories.tsx";
const assistant = "../../../packages/assistant/src/chat/ui/PortfolioVisitorChat.stories.tsx";
const welcome = "../src/stories/welcome.stories.tsx";
const guide = "../src/stories/pageforge-guide.stories.tsx";
const live = "../../../apps/devstudio/src/components/pageforge/site-builder/SitesView.stories.tsx";
const portfolio =
  "../../../apps/devstudio/src/components/pageforge/portfolios/public/engineer/EngineerPage.stories.tsx";
const home = "../../../apps/devstudio/src/components/platform/home/HomePage.stories.tsx";
const mixed = "../src/stories/migration-qa.stories.tsx";
const sections = "../src/stories/section-library.stories.tsx";
const effects = "../src/stories/effects.stories.tsx";
const catalog = "../src/stories/pageforge-mockups/SectionCatalog.stories.tsx";
const builder = "../src/stories/pageforge-mockups/PageForge.stories.tsx";
const services = "../src/stories/pageforge-mockups/services-composition.stories.tsx";
const studio = "../../../apps/devstudio/src/components/studio/StudioHome.stories.tsx";
const devportfolio = "../../../apps/devportfolio/src/components/home/Home.stories.tsx";
const otherPackage = "../../../packages/example/src/a/b/Widget.stories.tsx";
const fixtures = [
  current,
  shell,
  assistant,
  welcome,
  guide,
  live,
  portfolio,
  home,
  mixed,
  sections,
  effects,
  catalog,
  builder,
  services,
  studio,
  devportfolio,
  otherPackage,
];

function selected(scope?: string) {
  return fixtures.filter((file) => storyGlobs(scope).some((glob) => matchesGlob(file, glob)));
}

describe("Storybook discovery", () => {
  it("limits combined package discovery to workspace source directories", () => {
    const matches = (file: string) =>
      storyGlobs("combined").some((glob) => matchesGlob(file, glob));
    expect(matches(devportfolio)).toBe(true);
    expect(matches(otherPackage)).toBe(true);
    expect(matches("../../../public-packages/ui/node_modules/example/src/Widget.stories.tsx")).toBe(
      false,
    );
  });

  it("keeps the combined test suite and the UI-only snapshot build", () => {
    expect(selected()).toEqual([
      current,
      shell,
      assistant,
      welcome,
      guide,
      live,
      portfolio,
      home,
      mixed,
      sections,
      effects,
      catalog,
      builder,
      services,
      studio,
      devportfolio,
    ]);
    expect(selected("current")).toEqual(selected());
    expect(selected("combined")).toEqual(fixtures);
    expect(selected("ui")).toEqual([current]);
  });
});
