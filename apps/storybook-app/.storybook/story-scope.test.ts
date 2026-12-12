import { matchesGlob } from "node:path";

import { describe, expect, it } from "vitest";

import { previewStylesheet, storyGlobs } from "./story-scope";

const current = "../../../packages/ui/src/chat/chat-window/ChatWindow.stories.tsx";
const legacy = "../../../packages/ui_old/src/chat/StudioChatScreen.stories.tsx";
const welcome = "../src/stories/welcome.stories.tsx";
const mixed = "../src/stories/migration-qa.stories.tsx";
const sections = "../src/stories/section-library.stories.tsx";
const effects = "../src/stories/effects.stories.tsx";
const catalogue = "../src/stories/component-catalogue.stories.tsx";
const studio = "../../../apps/my-dev-studio/views/studio/Home.stories.tsx";
const fixtures = [current, legacy, welcome, mixed, sections, effects, catalogue, studio];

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
    expect(selected("current")).toEqual([current, welcome, effects, catalogue]);
    expect(selected("old")).toEqual([legacy, welcome, mixed, sections, effects, studio]);
  });

  it("keeps the combined test suite and the UI-only snapshot build", () => {
    expect(selected()).toEqual([current, welcome, effects, catalogue]);
    expect(selected("combined")).toEqual(fixtures);
    expect(selected("ui")).toEqual([current, catalogue]);
  });
});
