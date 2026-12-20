// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MotionBackground } from "./MotionBackground";

const media = {
  crop: "contain",
  kind: "video",
  labels: {
    pauseBackgroundMotion: "Arka planı duraklat",
    playBackgroundMotion: "Arka planı oynat",
  },
  overlay: "strong",
  position: "top",
  src: "/approved/motion?motion=1",
  still: "/approved/poster",
} as const;

describe("Decorative motion", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("uses the same crop and overlay throughout, leaving text and controls outside the decorative layer", () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    const { container, rerender } = render(<MotionBackground {...media} />);
    const button = screen.getByRole("button", { name: media.labels.playBackgroundMotion });
    const image = container.querySelector("img");
    expect(image?.style.objectFit).toBe("contain");
    expect(image?.style.objectPosition).toContain("top");
    expect(container.querySelector('[data-overlay="strong"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(button.closest('[aria-hidden="true"]')).toBeNull();
    expect(container.querySelector("video")).toBeNull();
    button.focus();
    fireEvent.click(button);
    const video = container.querySelector("video");
    if (!video) throw new Error("Missing video");
    expect(video.muted).toBe(true);
    expect(video.playsInline).toBe(true);
    expect(video.style.objectFit).toBe("contain");
    expect(video.style.objectPosition).toContain("top");
    fireEvent.playing(video);
    expect(screen.getByRole("button", { name: media.labels.pauseBackgroundMotion })).toBe(
      document.activeElement,
    );
    fireEvent.click(button);
    expect(pause).toHaveBeenCalledOnce();
    expect(video.hidden).toBe(true);
    fireEvent.click(button);
    rerender(<MotionBackground {...media} src="/replacement?motion=1" />);
    expect(container.querySelector("video")).toBeNull();
    expect(screen.getByRole("button", { name: media.labels.playBackgroundMotion })).toBeTruthy();
  });

  it("keeps the poster after playback is blocked, then drops a failed rendition", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(new Error("blocked"));
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    const { container } = render(<MotionBackground {...media} />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    await screen.findByRole("button", { name: media.labels.playBackgroundMotion });
    const video = container.querySelector("video");
    if (!video) throw new Error("Missing video");
    expect(video.hidden).toBe(true);
    fireEvent.error(video);
    expect(screen.queryByRole("button")).toBeNull();
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector("img")?.getAttribute("src")).toBe(media.still);
    fireEvent.error(container.querySelector("img")!);
    expect(container.querySelector("img")).toBeNull();
  });

  it("honors device motion changes during playback without auto-resuming", () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    const preference = Object.assign(new EventTarget(), { matches: false });
    vi.stubGlobal("matchMedia", () => preference);
    const { container } = render(<MotionBackground {...media} />);
    fireEvent.click(screen.getByRole("button"));
    expect(container.querySelector("video")).toBeTruthy();
    act(() => {
      preference.matches = true;
      preference.dispatchEvent(new Event("change"));
    });
    expect(container.querySelector("video")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
    expect(container.querySelector("img")).toBeTruthy();
    act(() => {
      preference.matches = false;
      preference.dispatchEvent(new Event("change"));
    });
    expect(container.querySelector("video")).toBeNull();
  });
});
