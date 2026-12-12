import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import type { StoryContext } from "@storybook/react-vite";

import { withStoryFrame } from "./with-story-frame";

function frame(title: string, parameters: StoryContext["parameters"] = {}) {
  const context = { globals: {}, parameters, title, viewMode: "story" } as StoryContext;
  return render(withStoryFrame(() => <button type="button">Example</button>, context)).container;
}

describe("Storybook canvas decorator", () => {
  afterEach(cleanup);

  it("frames components once and leaves page stories unboxed", () => {
    const component = frame("UI/Actions/Button");
    expect(component.querySelectorAll(".story-canvas > .story-canvas-surface")).toHaveLength(1);
    expect(component.querySelectorAll("[data-story-canvas]")).toHaveLength(1);
    const page = frame("UI/Actions/Button", { pageCanvas: true });
    expect(page.querySelector("[data-story-canvas]")).toBeNull();
  });

  it.each(["UI/Sections/Header", "UI Old/Sections/Header", "Section Library/Header"])(
    "uses one section canvas for %s",
    (title) => {
      const section = frame(title);
      expect(section.querySelectorAll(".story-canvas > .story-canvas-surface")).toHaveLength(1);
      expect(section.querySelector("[data-story-canvas]")).toBeNull();
      expect(section.querySelector('[data-section-story-canvas="padded"]')).toBeTruthy();
    },
  );

  it("honors fullscreen and explicit section padding", () => {
    const title = "UI/Sections/Section";
    const full = frame(title, { layout: "fullscreen" });
    expect(full.querySelector(".story-canvas-surface")).toBeNull();
    expect(full.querySelector('[data-section-story-canvas="full-bleed"]')).toBeTruthy();
    const padded = frame(title, { pageCanvas: true, sectionCanvas: "padded" });
    expect(padded.querySelector('[data-section-story-canvas="padded"]')).toBeTruthy();
  });
});
