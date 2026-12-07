import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { PageForgeGallerySection } from "@shared/lib/schemas/pageforge";

import { PageForgeGalleryContent } from "./gallery-content";

const section: PageForgeGallerySection = {
  body: "Recent work",
  images: [
    { alt: "Harbour at dawn", assetId: "40000000-0000-4000-8000-000000000001", caption: "Dawn" },
    { alt: "Market stall", assetId: "40000000-0000-4000-8000-000000000002" },
  ],
  kind: "gallery",
  schemaVersion: 1,
};
const assetUrl = (id: string) => `/media/${id}`;

describe("PageForge gallery content", () => {
  it("renders every image as a button that opens the lightbox on that photo", () => {
    render(<PageForgeGalleryContent assetUrl={assetUrl} section={section} variant="grid" />);
    expect(screen.getByText("Dawn")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Open photo: Market stall" }));
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getAllByText("02 / 02").length).toBeGreaterThan(0);
  });

  it("skips images without a resolvable URL", () => {
    const { container } = render(
      <PageForgeGalleryContent
        assetUrl={(id) => (id.endsWith("1") ? assetUrl(id) : undefined)}
        section={section}
        variant="masonry"
      />,
    );
    expect(within(container).getAllByRole("button")).toHaveLength(1);
  });

  it("shows placeholder tiles only when previews ask for them", () => {
    const empty = { ...section, body: undefined, images: [] };
    const { container, rerender } = render(
      <PageForgeGalleryContent section={empty} variant="featured" />,
    );
    expect(container.innerHTML).toBe("");
    rerender(<PageForgeGalleryContent placeholders section={empty} variant="featured" />);
    expect(screen.getByText("Add photos in the page editor")).toBeTruthy();
  });
});
