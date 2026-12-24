// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Media } from "./Media";

describe("Media", () => {
  afterEach(cleanup);

  it("fills a frameless cover and preserves the unavailable message", () => {
    const { container } = render(
      <Media imageUrl="/photo.jpg" presentation="cover" priority title="Clock" />,
    );
    expect(container.firstElementChild?.className).toBe("relative overflow-hidden");
    const image = screen.getByRole("img");
    expect(image.getAttribute("loading")).toBe("eager");
    expect(image.getAttribute("fetchpriority")).toBe("high");
    expect(image.className).toContain("max-w-none");
    expect(image.parentElement?.className).not.toMatch(/rounded|ring|aspect-/);
    fireEvent.error(image);
    expect(screen.getByRole("status").textContent).toContain("Clock");
  });

  it("keeps non-priority cards lazy", () => {
    render(<Media imageUrl="/photo.jpg" title="Clock" />);
    const image = screen.getByRole("img");
    expect(image.getAttribute("loading")).toBe("lazy");
    expect(image.hasAttribute("fetchpriority")).toBe(false);
    expect(image.className).toContain("max-w-[36.25rem]");
  });

  it("uses the elevated preview surface without repeating image alt text", () => {
    const { container } = render(
      <Media imageUrl="/examples/orbit-brand.svg" title="Orbit artwork" />,
    );
    const root = container.querySelector('[data-slot="media"]');
    expect(root?.classList.contains("shadow-lg")).toBe(true);
    expect(root?.classList.contains("rounded-3xl")).toBe(true);
    const cover = screen.getByRole("img", { name: "Orbit artwork" }).parentElement;
    expect(cover?.getAttribute("data-slot")).toBe("media-cover");
    expect(cover?.classList.contains("rounded-2xl")).toBe(true);
    expect(screen.queryByText("Orbit artwork")).toBeNull();
  });

  it("keeps the preview label, heading, description and link when the artwork fails", () => {
    render(
      <Media
        details={{
          description: "Selected work.",
          label: "Portfolio",
          link: { href: "/portfolio", label: "View a portfolio" },
          title: "Ideas made real.",
        }}
        imageUrl="/missing.svg"
        title="Orbit artwork"
      />,
    );
    fireEvent.error(screen.getByRole("img"));
    expect(screen.getByText("Portfolio")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Ideas made real." })).toBeTruthy();
    expect(screen.getByText("Selected work.")).toBeTruthy();
    expect(screen.getByRole("link", { name: "View a portfolio" }).getAttribute("href")).toBe(
      "/portfolio",
    );
    expect(screen.getByRole("status").textContent).toContain("Image unavailable");
  });

  it("omits unsafe preview links while preserving the original caption", () => {
    render(
      <Media
        caption="Project notes"
        details={{ link: { href: "javascript:alert(1)", label: "Details" }, title: "Case study" }}
        imageUrl="/preview.svg"
        title="Preview"
      />,
    );
    expect(screen.getByText("Case study")).toBeTruthy();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByText("Project notes").tagName).toBe("FIGCAPTION");
  });
  it("keeps the caption inside one elevated surface and respects caller overrides", () => {
    const { container, rerender } = render(<Media caption="Gallery" title="Study" />);
    const frame = container.querySelector("figure");
    expect(frame?.classList.contains("shadow-lg")).toBe(true);
    expect(frame?.querySelector(".shadow-lg")).toBeNull();
    rerender(<Media caption="Gallery" className="shadow-none p-0 gap-0" title="Study" />);
    expect(frame?.classList.contains("shadow-lg")).toBe(false);
    expect(frame?.classList.contains("gap-5")).toBe(false);
    expect(frame?.classList.contains("shadow-none")).toBe(true);
  });

  it("explains when there is no supported media to display", () => {
    render(<Media imageUrl="data:image/svg+xml,fixture" title="Atlas interface" />);

    expect(screen.getByRole("status").textContent).toContain("Media unavailable");
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("explains when the cover image fails to load and keeps the description", () => {
    const { container } = render(
      <Media imageUrl="https://example.com/cover.jpg" title="Ridgeline portfolio" />,
    );

    fireEvent.error(container.querySelector("img") as HTMLImageElement);

    expect(screen.getByRole("status").textContent).toContain("Image unavailable");
    expect(container.querySelector("img")).toBeNull();
  });

  it("does not embed the YouTube player until the visitor asks", () => {
    const { container } = render(<Media title="Example video" youtubeId="dQw4w9WgXcQ" />);

    expect(container.querySelector("iframe")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Load YouTube video: Example video" }));

    expect(container.querySelector("iframe")?.getAttribute("src")).toBe(
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    );
  });

  it("ignores a malformed YouTube ID", () => {
    const { container } = render(<Media title="Example video" youtubeId="not a video" />);

    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("opens a public Instagram post in a new tab without embedding it", () => {
    const { container } = render(
      <Media sourceUrl="https://www.instagram.com/p/ABC123/" title="Ridgeline portfolio" />,
    );

    const link = screen.getByRole("link", { name: /Open original: Ridgeline portfolio/ });
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(container.querySelector("iframe")).toBeNull();
  });

  it("wraps the media in a figure with its caption", () => {
    const { container } = render(
      <Media caption="A closer look at the work." title="Atlas interface" />,
    );

    expect(container.querySelector("figure")).toBeTruthy();
    expect(container.querySelector("figcaption")?.textContent).toBe("A closer look at the work.");
  });

  it("is a plain block without a caption", () => {
    const { container } = render(<Media title="Atlas interface" />);

    expect(container.querySelector("figure")).toBeNull();
    expect(container.querySelector("figcaption")).toBeNull();
  });

  it("shows custom media instead of the built-in content", () => {
    render(
      <Media caption="Custom">
        <span aria-label="Atlas artwork" role="img" />
      </Media>,
    );

    expect(screen.getByRole("img", { name: "Atlas artwork" })).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("supports a captioned native video, validates its tracks and retains a social source", () => {
    const { container } = render(
      <Media
        caption="A studio tour"
        captionsUrl="javascript:invalid"
        sourceUrl="https://www.instagram.com/p/ABC123/"
        title="Workshop"
        videoUrl="https://example.test/tour.mp4"
      />,
    );
    expect(container.querySelector("figure video source")?.getAttribute("src")).toBe(
      "https://example.test/tour.mp4",
    );
    expect(container.querySelector("track")).toBeNull();
    expect(container.querySelector("a")?.href).toContain("instagram.com");
  });

  it("uses native controls and defers loading a video with captions", () => {
    const { container } = render(
      <Media
        captionsUrl="https://example.test/captions.vtt"
        title="Walkthrough"
        videoUrl="https://example.test/walkthrough.mp4"
      />,
    );

    const video = container.querySelector("video");
    expect(video?.controls).toBe(true);
    expect(video?.preload).toBe("none");
    expect(video?.querySelector("track")?.getAttribute("src")).toBe(
      "https://example.test/captions.vtt",
    );
  });

  it("links to a public Pinterest post without embedding it", () => {
    const { container } = render(
      <Media sourceUrl="https://www.pinterest.com/pin/123456/" title="Moodboard" />,
    );

    expect(
      screen.getByRole("link", { name: "Open original: Moodboard" }).getAttribute("href"),
    ).toBe("https://www.pinterest.com/pin/123456/");
    expect(container.querySelector("iframe")).toBeNull();
  });
});
