// @vitest-environment jsdom
import { act, fireEvent, render, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { PageForgeGallerySection } from "@internal/types";

const refresh = vi.fn();

import { GalleryImagesEditor } from "./GalleryImagesEditor";

const siteId = "10000000-0000-4000-8000-000000000001";
const links = {
  assetUrl: (id: string) => `/images/${siteId}/${id}`,
  images: "#images",
  refresh,
  upload: async () => undefined,
};
const pending = "40000000-0000-4000-8000-000000000001";
const approved = "40000000-0000-4000-8000-000000000002";
const assets = [
  { bytes: 1000, id: pending, label: "Harbour", status: "pending" as const },
  { bytes: 1000, id: approved, label: "Market", status: "approved" as const },
];
const section: PageForgeGallerySection = {
  images: [{ alt: "Harbour", assetId: pending }],
  kind: "gallery",
  schemaVersion: 1,
};

describe("gallery images editor", () => {
  beforeEach(() => vi.clearAllMocks());

  it("adds an uploaded site image that is not in the gallery yet", () => {
    const update = vi.fn();
    const { container } = render(
      <GalleryImagesEditor assets={assets} links={links} section={section} update={update} />,
    );
    fireEvent.click(within(container).getByRole("button", { name: "Add Market" }));
    expect(update).toHaveBeenCalledWith({
      ...section,
      images: [...section.images, { alt: "Market", assetId: approved }],
    });
    expect(within(container).queryByRole("button", { name: "Add Harbour" })).toBeNull();
  });

  it("approves pending gallery images from the editor and refreshes the image list", async () => {
    const approveImage = vi.fn(async () => ({ ok: true as const }));
    const { container } = render(
      <GalleryImagesEditor
        approveImage={approveImage}
        assets={assets}
        links={links}
        section={section}
        update={vi.fn()}
      />,
    );
    expect(within(container).getByText("Needs approval")).toBeTruthy();
    await act(async () => {
      fireEvent.click(within(container).getByRole("button", { name: "Approve for publishing" }));
    });
    expect(approveImage).toHaveBeenCalledWith(pending, true);
    expect(refresh).toHaveBeenCalled();
  });

  it("edits alt text and reorders images", () => {
    const update = vi.fn();
    const two = { ...section, images: [...section.images, { alt: "Market", assetId: approved }] };
    const { container } = render(
      <GalleryImagesEditor assets={assets} links={links} section={two} update={update} />,
    );
    const [first] = within(container).getAllByLabelText("Image description (alt text)");
    if (!first) throw new Error("missing input");
    fireEvent.change(first, { target: { value: "Boats at dawn" } });
    expect(update).toHaveBeenLastCalledWith({
      ...two,
      images: [{ alt: "Boats at dawn", assetId: pending }, two.images[1]],
    });
    fireEvent.click(
      within(container).getAllByRole("button", { name: "Move up" })[1] as HTMLElement,
    );
    expect(update).toHaveBeenLastCalledWith({ ...two, images: [two.images[1], two.images[0]] });
  });
});
