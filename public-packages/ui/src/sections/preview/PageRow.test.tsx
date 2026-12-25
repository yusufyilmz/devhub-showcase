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
        <div tabIndex={-1}>
          <PageRow pinnedIndex={0} slots={[<p key="profile">Profile</p>, <p key="work">Work</p>]} />
        </div>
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

describe("Row media", () => {
  afterEach(cleanup);
  const backgroundMotion = {
    labels: { pauseBackgroundMotion: "Pause", playBackgroundMotion: "Play" },
    src: "/draft/video?motion=1",
  };
  const slots = [
    <div key="copy">
      <h2>Workshop</h2>
      <a href="#tour">See tour</a>
    </div>,
  ];
  it("keeps a full-width poster separate from the reading column and neighboring still", () => {
    const { container } = render(
      <>
        <PageRow
          backgroundMotion={backgroundMotion}
          backgroundUrl="/poster"
          slots={slots}
          width="reading"
        />
        <PageRow backgroundUrl="/garden" slots={[<p key="copy">Next</p>]} />
      </>,
    );
    const heading = screen.getByRole("heading", { name: "Workshop" });
    const content = heading.closest("[data-row-content]");
    expect(content?.className).toContain("max-w-prose");
    expect(content?.querySelector("[data-slot=motion-background]")).toBeNull();
    const backdrop = container.querySelector("[data-slot=motion-background]");
    expect(backdrop?.getAttribute("data-overlay")).toBe("soft");
    expect(backdrop?.querySelector("img")?.getAttribute("src")).toBe("/poster");
    expect(backdrop?.contains(screen.getByRole("link"))).toBe(false);
    expect(screen.getByText("Next").closest("[data-page-width]")?.getAttribute("style")).toContain(
      "/garden",
    );
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(container.querySelector("video")).toBeNull();
  });
  it("anchors the editor resize control to the split grid inside the motion layer", () => {
    render(
      <PageRow
        backgroundMotion={backgroundMotion}
        backgroundUrl="/poster"
        leftPercent={35}
        slots={[...slots, <div key="events">Dates</div>]}
        tools={
          <button data-resize="columns" type="button">
            Resize columns
          </button>
        }
      />,
    );
    const grid = screen.getByRole("button", { name: "Resize columns" }).parentElement;
    expect(grid?.hasAttribute("data-row-content")).toBe(true);
    expect(grid?.classList.contains("relative")).toBe(true);
    expect(grid?.style.getPropertyValue("--columns")).toContain("35");
  });

  it("never exposes playback without a poster", () => {
    render(<PageRow backgroundMotion={backgroundMotion} slots={slots} />);
    expect(screen.getByRole("link")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("Edge-to-edge columns", () => {
  afterEach(cleanup);
  const slots = [<p key="photo">Photo</p>, <p key="copy">Copy</p>];

  it("joins the columns of a full-width row without a gap", () => {
    const { container } = render(<PageRow gap="none" slots={slots} width="bleed" />);
    expect(container.querySelector("[data-flush-row]")).not.toBeNull();
  });

  it.each([
    { gap: "none", slots, width: "contained" },
    { gap: "normal", slots, width: "bleed" },
    { gap: "none", slots: slots.slice(0, 1), width: "bleed" },
  ] as const)("leaves other rows as they were", (props) => {
    const { container } = render(<PageRow {...props} />);
    expect(container.querySelector("[data-flush-row]")).toBeNull();
  });
});
