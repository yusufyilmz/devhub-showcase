// @vitest-environment jsdom

import { createElement } from "react";

import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getMessages } from "@mezatonline/i18n";

import { SellerItemsPage } from "@/app/views/seller-items/seller-items-page";

import { chooseOption, openOptions } from "./select-field.mjs";

const { refresh } = vi.hoisted(() => ({ refresh: vi.fn() }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh }),
}));
vi.mock("next/image", () => ({
  default: (props) => createElement("img", { alt: props.alt, src: props.src }),
}));

const itemId = "61fd3d4d-e9ed-4e4a-9fc3-47b917e9f8cd";
const approved = {
  description: "A documented historic coin.",
  id: itemId,
  status: "approved",
  subcategory: "coins-and-medals",
  title: "Historic coin",
};

function renderSellerItems(overrides = {}) {
  const props = {
    editable: true,
    formItemId: itemId,
    gallery: null,
    imageError: false,
    item: null,
    items: [],
    itemsError: false,
    locale: "en",
    lot: "clock",
    messages: getMessages("en"),
    removeItemImage: vi.fn(),
    reviewFailed: false,
    reviewSubmitted: false,
    reviews: null,
    saved: false,
    saveItem: vi.fn(),
    selectedError: false,
    signOutAction: vi.fn(),
    submitItemForReview: vi.fn(),
    ...overrides,
  };
  const view = render(createElement(SellerItemsPage, props));
  return { ...props, ...view };
}

describe("seller listings", () => {
  afterEach(() => {
    cleanup();
    refresh.mockClear();
    vi.unstubAllGlobals();
  });

  it("shows the review requirement for each eligible draft selection", async () => {
    const { saveItem } = renderSellerItems();
    const category = screen.getByLabelText("Category", { exact: true });
    const subcategory = screen.getByLabelText("Subcategory", { exact: true });
    expect(category.getAttribute("aria-required")).toBe("true");
    expect(subcategory.getAttribute("aria-required")).toBe("true");
    expect(subcategory.disabled).toBe(true);

    chooseOption(category, "antiques-and-collectibles");
    expect(
      within(openOptions(subcategory)).queryByRole("option", { name: /archaeological/i }),
    ).toBeNull();
    fireEvent.keyDown(document, { key: "Escape" });
    chooseOption(subcategory, "clocks-and-watches");
    expect(screen.getByText("Standard review")).toBeTruthy();
    chooseOption(subcategory, "coins-and-medals");
    expect(screen.getByText("Documentation required")).toBeTruthy();

    chooseOption(category, "electronics");
    expect(subcategory.value).toBe("");
    expect(screen.queryByText("Documentation required")).toBeNull();
    chooseOption(subcategory, "phones");
    fireEvent.change(screen.getByLabelText("Item title"), { target: { value: "Used phone" } });
    saveItem.mockResolvedValue({ error: "" });
    fireEvent.submit(category.form);
    await waitFor(() => expect(saveItem).toHaveBeenCalledTimes(1));
    const [, payload] = saveItem.mock.calls[0];
    expect(payload.get("category")).toBe("electronics");
    expect(payload.get("subcategory")).toBe("phones");
  });

  it("keeps an approved listing read-only with its stored classification and history", () => {
    renderSellerItems({
      editable: false,
      item: approved,
      itemId,
      items: [approved],
      reviews: { data: [{ id: 3, note: "Provenance verified.", status: "approved" }] },
    });

    expect(screen.getByRole("heading", { name: "Historic coin" })).toBeTruthy();
    expect(screen.getByText("Antiques & Collectibles")).toBeTruthy();
    expect(screen.getAllByText("Historic coins and medals").length).toBeGreaterThan(0);
    expect(screen.getByText("Documentation required")).toBeTruthy();
    expect(screen.getByText("Provenance verified.")).toBeTruthy();
    expect(
      screen.getByRole("link", { name: /Historic coin.*Approved/ }).getAttribute("aria-current"),
    ).toBe("page");
    expect(screen.queryByRole("button", { name: "Save draft" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Submit for review" })).toBeNull();
    expect(screen.queryByLabelText("Item photos")).toBeNull();
  });

  it("posts each photo and reports a partial upload failure", async () => {
    renderSellerItems({ item: { ...approved, status: "draft" }, itemId });
    const first = Promise.withResolvers();
    const post = vi.fn().mockReturnValueOnce(first.promise).mockResolvedValueOnce({ ok: false });
    vi.stubGlobal("fetch", post);
    const input = screen.getByLabelText("Item photos");
    const files = [
      new File(["one"], "first.png", { type: "image/png" }),
      new File(["two"], "second.webp", { type: "image/webp" }),
    ];
    fireEvent.change(input, { target: { files } });
    fireEvent.submit(input.form);

    expect(screen.getByRole("button", { name: "Uploading…" }).disabled).toBe(true);
    first.resolve({ ok: true });
    expect((await screen.findByRole("alert")).textContent).toContain(
      "Some photos could not be uploaded",
    );
    expect(post).toHaveBeenCalledTimes(2);
    for (const [index, [url, options]] of post.mock.calls.entries()) {
      expect(url).toBe("/en/account/items/images");
      expect(options.method).toBe("POST");
      expect(options.body.get("itemId")).toBe(itemId);
      expect(options.body.get("photo").name).toBe(files[index].name);
    }
    expect(refresh).toHaveBeenCalledOnce();
  });

  it("shows a pending state while submitting the saved draft for review", async () => {
    const request = Promise.withResolvers();
    const submitItemForReview = vi.fn().mockReturnValue(request.promise);
    renderSellerItems({
      item: { ...approved, status: "draft" },
      itemId,
      submitItemForReview,
    });

    const submit = screen.getByRole("button", { name: "Submit for review" });
    fireEvent.submit(submit.form);
    expect((await screen.findByRole("button", { name: "Submitting…" })).disabled).toBe(true);
    expect(submitItemForReview.mock.calls[0][0].get("itemId")).toBe(itemId);
    request.resolve();
    expect((await screen.findByRole("button", { name: "Submit for review" })).disabled).toBe(false);
  });

  it("describes an empty inventory and keeps every item's status and action in a long list", () => {
    renderSellerItems();
    expect(
      screen.getByText("Save the draft before adding photos and requesting review."),
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: "New draft" })).toBeTruthy();
    cleanup();

    const items = Array.from({ length: 8 }, (_, index) => ({
      id: `item-${index}`,
      status: index % 2 === 0 ? "draft" : "approved",
      subcategory: "phones",
      title: `Listed item ${index + 1}`,
    }));
    const view = renderSellerItems({ items });
    expect(screen.getByText("8 items")).toBeTruthy();
    for (const item of items) {
      const card = screen.getByRole("link", { name: new RegExp(item.title) });
      expect(card.textContent).toContain(item.status === "draft" ? "Draft" : "Approved");
      expect(card.textContent).toContain(
        item.status === "draft" ? "Continue editing" : "View listing",
      );
    }
    expect(view.container.querySelector("[data-slot=inventory-list]")?.className).toMatch(
      /lg:overflow-y-auto/,
    );
    expect(view.container.querySelector("[data-slot=inventory-workspace]")?.className).toMatch(
      /grid-cols-1/,
    );
    expect(view.container.querySelector("[data-slot=inventory-workspace]")?.className).toMatch(
      /lg:grid-cols-/,
    );
  });

  it("explains rejected, changes-requested, and approved states in words", () => {
    const notes = {
      approved:
        "Review approved this item for the pilot. Approval does not certify authenticity or provenance.",
      changes_requested:
        "A moderator asked for changes. Update the saved draft and submit it again. This is not an approval or a rejection.",
      rejected:
        "Review rejected this item, so it cannot be sent to auction. Rejection is a moderation decision, not a public finding.",
    };
    const statusLabel = {
      approved: "Approved",
      changes_requested: "Changes requested",
      rejected: "Rejected",
    };
    for (const status of ["approved", "changes_requested", "rejected"]) {
      cleanup();
      renderSellerItems({
        editable: status === "changes_requested",
        item: { ...approved, status },
        itemId,
      });
      expect(screen.getByText(notes[status])).toBeTruthy();
      expect(screen.getAllByText(statusLabel[status]).length).toBeGreaterThan(0);
    }
  });

  it("shows upload progress and names a photo that is too large to send", async () => {
    renderSellerItems({ item: { ...approved, status: "draft" }, itemId });
    const first = Promise.withResolvers();
    const post = vi.fn().mockReturnValue(first.promise);
    vi.stubGlobal("fetch", post);
    const input = screen.getByLabelText("Item photos");
    fireEvent.change(input, {
      target: { files: [new File(["one"], "first.png", { type: "image/png" })] },
    });
    fireEvent.submit(input.form);

    const progress = await screen.findByRole("progressbar");
    expect(progress.getAttribute("aria-valuenow")).toBe("0");
    expect(progress.getAttribute("aria-label")).toContain("first.png");
    first.resolve({ ok: true });
    expect(await screen.findByText("Photos uploaded.")).toBeTruthy();
    expect(screen.queryByRole("progressbar")).toBeNull();

    cleanup();
    renderSellerItems({ item: { ...approved, status: "draft" }, itemId });
    const blocked = vi.fn();
    vi.stubGlobal("fetch", blocked);
    const retry = screen.getByLabelText("Item photos");
    const huge = new File(["x"], "huge.png", { type: "image/png" });
    Object.defineProperty(huge, "size", { value: 3 * 1024 * 1024 + 1 });
    fireEvent.change(retry, { target: { files: [huge] } });
    fireEvent.submit(retry.form);
    expect((await screen.findByRole("alert")).textContent).toContain("huge.png");
    expect(blocked).not.toHaveBeenCalled();
  });

  it("marks the first photo as the cover and can move another photo there", () => {
    const moveItemImage = vi.fn();
    renderSellerItems({
      gallery: {
        data: [
          { path: "owner/item/one.png", signedUrl: "https://example.test/one.png" },
          { path: "owner/item/two.png", signedUrl: "https://example.test/two.png" },
        ],
      },
      item: { ...approved, status: "draft" },
      itemId,
      moveItemImage,
    });

    expect(screen.getByText("Cover")).toBeTruthy();
    expect(
      screen.getByText("Previews on this page use a private link for your account."),
    ).toBeTruthy();
    const setCover = screen.getByRole("button", { name: "Set as cover 2" });
    fireEvent.click(setCover);
    expect(moveItemImage).toHaveBeenCalledWith("cover", expect.any(FormData));
  });
});
