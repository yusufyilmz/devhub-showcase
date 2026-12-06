import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { type CustomSection, profile } from "@shared/config";
import { profileSchema } from "@shared/lib/profiles";
import { customSectionSchema } from "@shared/lib/section";
import { createSectionTemplate, sectionTemplateFileSchema } from "@shared/lib/section-templates";

import { HeroSection } from "./HeroSection";
import { HeroSectionEditor } from "./HeroSectionEditor";

const section = {
  id: "custom-aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
  items: [],
  options: { description: "Design for cultural spaces", mediaUrl: "https://example.com/cover.jpg" },
  renderer: "list",
  sectionType: "hero",
  title: "Design for public life",
  visible: true,
} satisfies CustomSection;
const background = {
  kind: "video",
  overlay: "soft",
  position: "top",
  poster: "https://example.com/still.jpg",
  url: "https://example.com/film.mp4",
} as const;
const cinematic = {
  ...section,
  options: { ...section.options, background, layout: "hero-cinematic" },
} satisfies CustomSection;

describe("HeroSection", () => {
  let reduced: boolean;
  let motionChanged: (() => void) | undefined;

  beforeEach(() => {
    reduced = false;
    motionChanged = undefined;
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: (_type: string, callback: () => void) => {
        motionChanged = callback;
      },
      get matches() {
        return reduced;
      },
      removeEventListener: vi.fn(),
    }));
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("keeps the existing image layout for older sections", () => {
    const { container } = render(<HeroSection section={section} />);
    expect(screen.getByRole("region", { name: section.title })).toBeTruthy();
    expect(container.querySelector("img")?.getAttribute("src")).toBe(section.options.mediaUrl);
    expect(screen.queryByRole("button", { name: /background/i })).toBeNull();
    expect(customSectionSchema.parse(section)).toEqual(section);
  });

  it("plays the muted video and restores the poster on pause and media failure", () => {
    const { container } = render(<HeroSection section={cinematic} />);
    const video = container.querySelector("video") as HTMLVideoElement;
    expect(video).toBeTruthy();
    expect(video.muted && video.loop && video.playsInline).toBe(true);
    expect(video.style.objectPosition).toMatch(/top$/);
    expect(container.querySelector('[data-overlay="soft"]')).toBeTruthy();
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledOnce();
    fireEvent.playing(video);
    fireEvent.click(screen.getByRole("button", { name: "Pause background" }));
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
    expect(container.querySelector("img")?.getAttribute("src")).toBe(background.poster);
    fireEvent.click(screen.getByRole("button", { name: "Play background" }));
    fireEvent.error(video);
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector("img")?.getAttribute("src")).toBe(background.poster);
    expect(screen.getByRole("heading", { name: section.title })).toBeTruthy();
  });

  it("offers a manual play button when autoplay is denied", async () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValueOnce(new Error("Blocked"));
    render(<HeroSection section={cinematic} />);
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Play background" })).toBeTruthy(),
    );
    fireEvent.click(screen.getByRole("button", { name: "Play background" }));
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2);
  });

  it("removes the GIF when paused or when reduced motion changes", () => {
    reduced = true;
    const url = "https://example.com/film.gif";
    const { container } = render(
      <HeroSection
        section={{
          ...cinematic,
          options: { ...cinematic.options, background: { ...background, kind: "gif", url } },
        }}
      />,
    );
    const gif = () => container.querySelector(`img[src="${url}"]`);
    expect(gif()).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Play background" }));
    expect(gif()).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Pause background" }));
    expect(gif()).toBeNull();
    expect(container.querySelector("img")?.getAttribute("src")).toBe(background.poster);
    reduced = false;
    act(() => motionChanged?.());
    reduced = true;
    act(() => motionChanged?.());
    expect(gif()).toBeNull();
  });

  it("rejects unsafe URLs in the schema and skips unsafe direct React input", () => {
    const unsafe = {
      ...cinematic,
      options: {
        ...cinematic.options,
        background: { ...background, url: "javascript:alert(1)" },
      },
    };
    expect(customSectionSchema.safeParse(unsafe).success).toBe(false);
    const { container } = render(<HeroSection section={unsafe} />);
    expect(container.querySelector("video, iframe")).toBeNull();
    expect(container.querySelector("img")?.getAttribute("src")).toBe(background.poster);
    expect(screen.getByRole("heading", { name: section.title })).toBeTruthy();
  });

  it("shows a still poster on the passive editor preview until playback is requested", () => {
    render(<HeroSection preview section={cinematic} />);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Play background" }));
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledOnce();
  });

  it("round-trips saved media and omits authored URLs from configuration-only templates", () => {
    const saved = profileSchema.parse({ ...profile, customSections: [cinematic] });
    const configOnly = createSectionTemplate(saved, "Cinematic layout");
    expect(configOnly.sections[0]?.options?.layout).toBe("hero-cinematic");
    expect(configOnly.sections[0]?.options?.background).toEqual({
      kind: "video",
      overlay: "soft",
      position: "top",
      url: "",
    });
    expect(
      createSectionTemplate(saved, "Complete Hero", true).sections[0]?.options?.background,
    ).toEqual(background);
    expect(
      sectionTemplateFileSchema.safeParse({
        ...configOnly,
        sections: [{ ...cinematic, options: { background, layout: "hero-cinematic" } }],
      }).success,
    ).toBe(false);
  });

  it("passes the cinematic editor's media settings through the section schema", () => {
    const onChange = vi.fn();
    render(<HeroSectionEditor onChange={onChange} section={cinematic} />);
    fireEvent.change(screen.getByLabelText("Background media URL"), {
      target: { value: "https://cdn.example.com/updated.webm" },
    });
    const parsed = customSectionSchema.parse(onChange.mock.lastCall?.[0]);
    expect(parsed.options?.background).toEqual({
      ...background,
      url: "https://cdn.example.com/updated.webm",
    });
    expect(parsed.options?.mediaUrl).toBe(section.options.mediaUrl);
  });
});
