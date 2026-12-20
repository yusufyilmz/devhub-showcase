// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PageRow } from "./PageRow";

describe("Pinned page columns", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("reserves the pinned header and falls back when the available height shrinks", () => {
    const { container } = render(
      <div data-preview-viewport="">
        <header data-page-header="standard" style={{ position: "sticky", top: 4 }} />
        <main>
          <PageRow pinnedIndex={0} slots={[<p key="profile">Profile</p>, <p key="work">Work</p>]} />
        </main>
      </div>,
    );
    const rail = screen.getByText("Profile").parentElement!;
    const viewport = container.firstElementChild!;
    const height = vi.spyOn(viewport, "clientHeight", "get").mockReturnValue(500);
    vi.spyOn(rail, "offsetHeight", "get").mockReturnValue(320);
    vi.spyOn(screen.getByRole("banner"), "offsetHeight", "get").mockReturnValue(80);
    fireEvent(window, new Event("resize"));
    expect(rail.style.top).toContain("84px");
    height.mockReturnValue(400);
    fireEvent(window, new Event("resize"));
    expect(rail.className).not.toContain(":sticky");
  });

  it("uses the nearest preview scroll surface and releases empty and oversized rails", () => {
    const { container } = render(
      <div data-preview-viewport="">
        <PageRow pinnedIndex={1} slots={[<p key="work">Work</p>, <p key="profile">Profile</p>]} />
      </div>,
    );
    const rail = screen.getByText("Profile").parentElement!;
    const viewport = container.firstElementChild!;
    vi.spyOn(viewport, "clientHeight", "get").mockReturnValue(400);
    const height = vi.spyOn(rail, "offsetHeight", "get").mockReturnValue(200);
    fireEvent(window, new Event("resize"));
    expect(rail.className).toContain(":sticky");
    height.mockReturnValue(405);
    fireEvent(window, new Event("resize"));
    expect(rail.className).not.toContain(":sticky");
    height.mockReturnValue(0);
    fireEvent(window, new Event("resize"));
    expect(rail.className).not.toContain(":sticky");
  });
});
