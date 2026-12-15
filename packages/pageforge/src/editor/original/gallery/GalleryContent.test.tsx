// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PageForgeGalleryContent } from "./GalleryContent";

const images = [
  {
    alt: "Harbour at dawn",
    assetId: "40000000-0000-4000-8000-000000000001",
    caption: "Dawn",
    src: "/media/harbour",
  },
  { alt: "Market stall", assetId: "40000000-0000-4000-8000-000000000002", src: "/media/market" },
];

describe("PageForge gallery content", () => {
  it("renders every image as a button that opens the lightbox on that photo", () => {
    render(<PageForgeGalleryContent body="Recent work" images={images} variant="grid" />);
    expect(screen.getByText("Dawn")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Open photo: Market stall" }));
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getAllByText("02 / 02").length).toBeGreaterThan(0);
  });

  it("shows placeholder tiles only when previews ask for them", () => {
    const { container, rerender } = render(
      <PageForgeGalleryContent images={[]} variant="featured" />,
    );
    expect(container.innerHTML).toBe("");
    rerender(<PageForgeGalleryContent images={[]} placeholders variant="featured" />);
    expect(screen.getByText("Add photos in the page editor")).toBeTruthy();
  });
});
