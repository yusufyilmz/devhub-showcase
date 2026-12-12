// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Media } from "./Media";

describe("Media", () => {
  afterEach(cleanup);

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
});
