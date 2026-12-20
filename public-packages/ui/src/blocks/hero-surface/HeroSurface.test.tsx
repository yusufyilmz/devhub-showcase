// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HeroSurface } from "./HeroSurface";
import type { HeroSurfaceOptions } from "./types";

const video = {
  kind: "video",
  overlay: "soft",
  position: "top",
  poster: "https://example.com/poster.png",
  url: "https://example.com/loop.webm",
} satisfies HeroSurfaceOptions["media"];

function stubReducedMotion(matches: boolean) {
  vi.stubGlobal("matchMedia", () => ({
    addEventListener: vi.fn(),
    matches,
    removeEventListener: vi.fn(),
  }));
}

describe("HeroSurface", () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    stubReducedMotion(false);
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("renders plain content without media", () => {
    const { container } = render(<HeroSurface>Intro</HeroSurface>);
    expect(screen.getByText("Intro").className).toContain("hero-surface-plain");
    expect(container.querySelector("img, video, button")).toBeNull();
  });

  it.each([
    "javascript:alert(1)",
    "https://user:secret@example.com/a.png",
    "/artwork/a.png",
    "//example.com/a.png",
  ])("rejects the media URL %s", (url) => {
    const { container } = render(
      <HeroSurface media={{ ...video, kind: "image", url }}>Intro</HeroSurface>,
    );
    expect(container.querySelector("img")).toBeNull();
  });

  it("accepts site-relative media only in the cinematic variant", () => {
    const { container, rerender } = render(
      <HeroSurface media={{ ...video, kind: "image", url: "/artwork/a.png" }} variant="cinematic">
        Intro
      </HeroSurface>,
    );
    expect(container.querySelector("img")?.getAttribute("src")).toBe("/artwork/a.png");
    rerender(
      <HeroSurface
        media={{ ...video, kind: "image", url: "//example.com/a.png" }}
        variant="cinematic"
      >
        Intro
      </HeroSurface>,
    );
    expect(container.querySelector("img")).toBeNull();
  });

  it("autoplays video and lets visitors pause it", () => {
    render(<HeroSurface media={video}>Intro</HeroSurface>);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Pause background video" }));
    expect(screen.getByRole("button", { name: "Play background video" })).toBeTruthy();
  });

  it("stays paused when reduced motion is preferred", () => {
    stubReducedMotion(true);
    render(<HeroSurface media={video}>Intro</HeroSurface>);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Play background video" })).toBeTruthy();
  });

  it("falls back to the poster when the video fails", () => {
    const { container } = render(<HeroSurface media={video}>Intro</HeroSurface>);
    const player = container.querySelector("video");
    if (!player) throw new Error("Missing player");
    fireEvent.error(player);
    expect(container.querySelector("video")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
    expect(container.querySelector("img")?.getAttribute("src")).toBe(video.poster);
  });
});
