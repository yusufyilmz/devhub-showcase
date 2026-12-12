// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { VideoPlayer } from "./VideoPlayer";

describe("VideoPlayer", () => {
  afterEach(cleanup);

  it("plays a native file with preload off and the caption shown", () => {
    const { container } = render(
      <VideoPlayer
        caption="A closer look at the work."
        src="https://example.com/walkthrough.mp4"
        title="Walkthrough"
      />,
    );

    const video = container.querySelector("video");
    expect(video?.parentElement?.classList.contains("shadow-lg")).toBe(true);
    expect(video?.getAttribute("preload")).toBe("none");
    expect(video?.hasAttribute("controls")).toBe(true);
    expect(screen.getByText("A closer look at the work.")).toBeTruthy();
  });

  it("refuses a native source that is not a video file or an allowed link", () => {
    const { container } = render(<VideoPlayer src="javascript:alert(1)" title="Unsafe" />);

    expect(container.querySelector("video")).toBeNull();
  });

  it("keeps the embed behind consent and loads YouTube after the click", () => {
    const { container } = render(
      <VideoPlayer source="embed" title="Example video" youtubeId="dQw4w9WgXcQ" />,
    );

    const frame = container.querySelector('[data-slot="media"]');
    expect(frame?.classList.contains("shadow-lg")).toBe(true);
    expect(container.querySelector("iframe")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /Load YouTube video/ }));

    expect(container.querySelector("iframe")?.getAttribute("src")).toBe(
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    );
  });

  it("limits the narrow viewport to a phone-width column", () => {
    const { container } = render(
      <VideoPlayer src="https://example.com/a.webm" title="Short" viewport="narrow" />,
    );

    const figure = container.querySelector('[data-slot="video-player"]') as HTMLElement;
    expect(figure.className).toContain("max-w-[20.5rem]");
  });
});
