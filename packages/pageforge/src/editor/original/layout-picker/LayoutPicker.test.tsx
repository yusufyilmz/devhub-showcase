// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { PageForgePage } from "@internal/types";

import { PageForgeLayoutPicker } from "./LayoutPicker";

const splitPage: PageForgePage = {
  layout: "split-scroll",
  placements: [
    {
      id: "10000000-0000-4000-8000-000000000001",
      presentation: { surface: "plain", variant: "prose", width: "contained" },
      region: "aside",
      sectionId: "10000000-0000-4000-8000-000000000002",
      visible: true,
    },
  ],
  schemaVersion: 1,
  title: "Test page",
};

describe("PageForge layout picker", () => {
  afterEach(cleanup);

  it("chooses a layout without relocation when Aside is empty", () => {
    const onChange = vi.fn();
    render(
      <PageForgeLayoutPicker
        document={{ ...splitPage, layout: "flow", placements: [] }}
        onChange={onChange}
      />,
    );

    expect(screen.getByRole("group", { name: "Page layout" }).getAttribute("data-slot")).toBe(
      "layout-picker",
    );
    fireEvent.click(screen.getByRole("radio", { name: "Gallery" }));
    expect(onChange).toHaveBeenCalledWith({
      layout: "gallery",
      relocateAside: false,
      type: "layout",
    });
  });

  it("confirms relocation, or restores selection and focus on cancel", () => {
    const onChange = vi.fn();
    render(<PageForgeLayoutPicker document={splitPage} onChange={onChange} />);
    const split = screen.getByRole<HTMLInputElement>("radio", { name: "Split" });
    const cover = screen.getByRole<HTMLInputElement>("radio", { name: "Cover" });

    expect(split.checked).toBe(true);
    fireEvent.click(cover);
    expect(screen.getByRole("status").textContent).toBe("1 section will move from Aside to Main.");
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(split.checked).toBe(true);
    expect(document.activeElement).toBe(split);

    fireEvent.click(cover);
    fireEvent.click(screen.getByRole("button", { name: "Move and switch" }));
    expect(onChange).toHaveBeenCalledWith({
      layout: "cover",
      relocateAside: true,
      type: "layout",
    });
    expect(document.activeElement).toBe(cover);
  });
});
