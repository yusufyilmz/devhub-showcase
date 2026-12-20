// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Navigator } from "./Navigator";

describe("Navigator", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    document.body.innerHTML = "";
  });

  it("lists a marker link for each entry and labels the landmark", () => {
    render(
      <Navigator
        items={[
          { description: "Recent projects", id: "work", title: "Selected work" },
          { id: "contact", title: "Contact" },
        ]}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "Page sections" });
    expect(nav.getAttribute("data-slot")).toBe("navigator");
    expect(screen.getByRole("link", { name: "Go to Selected work" }).getAttribute("href")).toBe(
      "#work",
    );
    expect(screen.getByRole("link", { name: "Go to Contact" })).toBeTruthy();
  });

  it("keeps authored anchors and resolves collisions in host-generated anchors", () => {
    vi.spyOn(HTMLElement.prototype, "getClientRects").mockReturnValue([
      {},
    ] as unknown as DOMRectList);
    render(
      <main>
        <section id="page-section-2">
          <h2>Work</h2>
        </section>
        <section>
          <h2>Experience</h2>
        </section>
        <Navigator getFallbackId={(index) => `page-section-${index}`} />
      </main>,
    );
    expect(screen.getByRole("link", { name: "Go to Work" }).getAttribute("href")).toBe(
      "#page-section-2",
    );
    expect(screen.getByRole("link", { name: "Go to Experience" }).getAttribute("href")).toBe(
      "#page-section-2-nav",
    );
  });

  it("takes the host's wording for the landmark and links", () => {
    render(
      <Navigator
        getItemLabel={(entry) => `${entry.title} bölümüne git`}
        items={[
          { id: "work", title: "İşler" },
          { id: "contact", title: "İletişim" },
        ]}
        label="Sayfa bölümleri"
      />,
    );
    expect(screen.getByRole("navigation", { name: "Sayfa bölümleri" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "İşler bölümüne git" })).toBeTruthy();
  });

  it("follows scrolling inside a nested scroll box", async () => {
    const tops: Record<string, number> = { one: 0, two: 900 };
    vi.spyOn(HTMLElement.prototype, "getClientRects").mockReturnValue([
      {},
    ] as unknown as DOMRectList);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
      this: HTMLElement,
    ) {
      return { top: tops[this.id] ?? 0 } as DOMRect;
    });
    render(
      <div data-testid="box">
        <div id="one" />
        <div id="two" />
        <Navigator
          items={[
            { id: "one", title: "One" },
            { id: "two", title: "Two" },
          ]}
        />
      </div>,
    );
    expect(screen.getByRole("link", { name: "Go to One" }).getAttribute("aria-current")).toBe(
      "location",
    );

    tops.one = -900;
    tops.two = 0;
    await act(async () => {
      screen.getByTestId("box").dispatchEvent(new Event("scroll"));
      await new Promise((resolve) => requestAnimationFrame(resolve));
    });

    expect(screen.getByRole("link", { name: "Go to Two" }).getAttribute("aria-current")).toBe(
      "location",
    );
  });

  it("renders nothing for fewer than two entries", () => {
    const { container } = render(<Navigator items={[{ id: "intro", title: "Introduction" }]} />);
    expect(container.innerHTML).toBe("");
  });
});
