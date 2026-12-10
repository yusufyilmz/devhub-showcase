// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ItemMedia } from "./ItemMedia";

describe("ItemMedia", () => {
  afterEach(cleanup);

  it("shows a cover image for the image type", () => {
    const { container } = render(
      <ItemMedia imageUrl="https://example.com/cover.jpg" title="Atlas" type="image" />,
    );

    expect(container.querySelector("img")?.getAttribute("alt")).toBe("Atlas");
  });

  it("plays a native video file with captions when one is supplied", () => {
    const { container } = render(
      <ItemMedia
        captionsUrl="https://example.com/captions.vtt"
        title="Walkthrough"
        type="video"
        videoUrl="https://example.com/walkthrough.mp4"
      />,
    );

    const video = container.querySelector("video");
    expect(video?.getAttribute("preload")).toBe("none");
    expect(container.querySelector("source")?.getAttribute("src")).toBe(
      "https://example.com/walkthrough.mp4",
    );
    expect(container.querySelector("track")?.getAttribute("src")).toBe(
      "https://example.com/captions.vtt",
    );
  });

  it("keeps a YouTube video behind a consent button", () => {
    const { container } = render(
      <ItemMedia title="Example video" type="video" youtubeId="dQw4w9WgXcQ" />,
    );

    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.getByRole("button", { name: /Load YouTube video/ })).toBeTruthy();
  });

  it("links a public social post without embedding it", () => {
    const { container } = render(
      <ItemMedia
        sourceUrl="https://www.pinterest.com/pin/123456/"
        title="Moodboard"
        type="social"
      />,
    );

    expect(screen.getByRole("link", { name: /Open original: Moodboard/ })).toBeTruthy();
    expect(container.querySelector("iframe")).toBeNull();
  });
});
