// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { IFramePreview } from "./IFramePreview";

describe("IFramePreview", () => {
  beforeAll(() => {
    Element.prototype.scrollIntoView = vi.fn();
    Element.prototype.hasPointerCapture = vi.fn(() => false);
    Element.prototype.releasePointerCapture = vi.fn();
  });

  afterEach(cleanup);

  it("shows the invalid message instead of a frame for an unsafe URL", () => {
    const { container } = render(<IFramePreview url="javascript:alert(1)" />);

    expect(screen.getByText("Enter a website URL to preview it.")).toBeTruthy();
    expect(container.querySelector("iframe")).toBeNull();
  });

  it("sandboxes the frame and clears the loading state once it loads", () => {
    const { container } = render(<IFramePreview url="https://example.com" />);

    const frame = container.querySelector("iframe");
    expect(frame?.getAttribute("sandbox")).toBe("allow-scripts");
    expect(screen.getByRole("status").textContent).toBe("Loading website…");

    fireEvent.load(frame as HTMLIFrameElement);

    expect(screen.queryByText("Loading website…")).toBeNull();
  });

  it("announces a frame error and keeps the original website link available", () => {
    render(<IFramePreview url="https://example.com" />);
    fireEvent.error(screen.getByTitle("Website preview"));

    expect(screen.getByRole("status").textContent).toBe(
      "Unable to load this preview. Open the website to view it.",
    );
    expect(screen.queryByTitle("Website preview")).toBeNull();
    expect(screen.getByRole("link", { name: "Open website preview" }).getAttribute("href")).toBe(
      "https://example.com",
    );
  });

  it("scales the frame when the visitor picks another zoom level", () => {
    const { container } = render(<IFramePreview scale={1} url="https://example.com" />);

    const zoom = screen.getByRole("combobox", { name: "Zoom" });
    fireEvent.keyDown(zoom, { key: "ArrowDown" });
    fireEvent.keyDown(screen.getByRole("option", { name: "50%" }), { key: "Enter" });

    const frame = container.querySelector("iframe") as HTMLIFrameElement;
    expect(frame.style.transform).toBe("scale(0.5)");
  });

  it("opens the site in a new tab with safe link attributes", () => {
    render(<IFramePreview url="https://example.com" />);

    const link = screen.getByRole("link", { name: "Open website preview" });
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });
});
