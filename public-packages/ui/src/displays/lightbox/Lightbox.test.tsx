// @vitest-environment jsdom

import { useState } from "react";

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Lightbox, type LightboxItem } from "./Lightbox";

afterEach(cleanup);

const items: LightboxItem[] = [
  {
    content: <span>Image A</span>,
    description: "Alpine silhouettes.",
    id: "a",
    title: "Night altitude",
  },
  {
    content: <span>Image B</span>,
    href: "https://example.com/harbour",
    id: "b",
    title: "Harbour",
  },
  { content: <span>Image C</span>, id: "c", title: "Dunes" },
];

function Controlled({ list = items, label = "Gallery preview", initial = null as number | null }) {
  const [index, setIndex] = useState<number | null>(initial);
  return (
    <>
      <button onClick={() => setIndex(0)} type="button">
        Open gallery
      </button>
      <Lightbox index={index} items={list} label={label} onIndexChange={setIndex} />
    </>
  );
}

describe("Lightbox", () => {
  it("unmounts the previous interactive preview when the selection changes", () => {
    const props = { items, onIndexChange: vi.fn() };
    const { rerender } = render(<Lightbox {...props} index={0} layout="preview" />);
    expect(screen.getByText("Image A")).toBeTruthy();
    rerender(<Lightbox {...props} index={1} layout="preview" />);
    expect(screen.queryByText("Image A")).toBeNull();
    expect(screen.getByText("Image B")).toBeTruthy();
  });

  it("shows the active item with its position and a labelled dialog", () => {
    render(<Controlled initial={0} />);
    const dialog = screen.getByRole("dialog", { name: "Night altitude" });
    expect(dialog).toBeTruthy();
    expect(screen.getByText("01 / 03")).toBeTruthy();
    expect(screen.getByText("Image A")).toBeTruthy();
  });

  it("moves between items with the buttons and the arrow keys", () => {
    render(<Controlled initial={0} />);
    fireEvent.click(screen.getByRole("button", { name: "Next item" }));
    expect(screen.getByText("02 / 03")).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowRight" });
    expect(screen.getByText("03 / 03")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Next item" }) as HTMLButtonElement).disabled).toBe(
      true,
    );
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowLeft" });
    expect(screen.getByText("02 / 03")).toBeTruthy();
  });

  it("leaves arrow keys to an input inside the preview", () => {
    const list = [
      { content: <input aria-label="Preview input" />, id: "form", title: "Form preview" },
      ...items.slice(0, 1),
    ];
    render(<Controlled initial={0} list={list} />);

    expect(fireEvent.keyDown(screen.getByRole("textbox"), { key: "ArrowRight" })).toBe(true);
    expect(screen.getByRole("dialog", { name: "Form preview" })).toBeTruthy();
  });

  it("shows a link only for items with an address", () => {
    render(<Controlled initial={1} />);
    const link = screen.getByRole("link", { name: "Open full page" });
    expect(link.getAttribute("href")).toBe("https://example.com/harbour");
  });

  it("keeps the previous media inert until the crossfade finishes", () => {
    render(<Controlled initial={0} />);
    const image = screen.getByText("Image A");
    const stage = image.closest('[data-slot="lightbox-stage"]');
    fireEvent.click(screen.getByRole("button", { name: "Next item" }));

    const previous = image.closest("[inert]");
    expect(previous).not.toBeNull();
    expect(screen.getByText("Image B").closest('[data-slot="lightbox-stage"]')).toBe(stage);
    expect(screen.getByRole("dialog", { name: "Harbour" })).toBeTruthy();
    if (previous) {
      // React may register the prefixed event when jsdom lacks AnimationEvent.
      fireEvent.animationEnd(previous);
      fireEvent(previous, new Event("webkitAnimationEnd", { bubbles: true }));
    }
    expect(screen.queryByText("Image A")).toBeNull();
  });

  it("hides navigation and the counter for a single item", () => {
    render(<Controlled initial={0} list={items.slice(0, 1)} />);
    expect(screen.queryByRole("button", { name: "Next item" })).toBeNull();
    expect(screen.queryByText("01 / 01")).toBeNull();
  });

  it("opens from a controlled index and returns focus to the external opener on Escape", async () => {
    render(<Controlled />);
    const opener = screen.getByRole("button", { name: "Open gallery" });
    opener.focus();
    fireEvent.click(opener);
    expect(screen.getByRole("dialog", { name: "Night altitude" })).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(opener));
  });

  it("asks for the first item when its own trigger is pressed", () => {
    const onIndexChange = vi.fn();
    render(
      <Lightbox
        index={null}
        items={items}
        onIndexChange={onIndexChange}
        trigger={<button type="button">Preview</button>}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Preview" }));
    expect(onIndexChange).toHaveBeenCalledWith(0);
  });

  it("calls onIndexChange with null when the close button is pressed", () => {
    const onIndexChange = vi.fn();
    render(<Lightbox index={0} items={items} onIndexChange={onIndexChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onIndexChange).toHaveBeenCalledWith(null);
  });

  it("keeps the title for assistive technology when labels are hidden", () => {
    render(<Lightbox index={0} items={items} onIndexChange={() => {}} showImageLabels={false} />);
    expect(screen.getByText("Night altitude").className).toContain("sr-only");
  });
});
