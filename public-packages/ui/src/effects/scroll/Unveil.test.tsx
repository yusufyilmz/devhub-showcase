// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { fakeScrollBox } from "./testing";
import { Unveil } from "./Unveil";

describe("Unveil", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("sweeps by default and staggers by index", () => {
    render(<Unveil index={2}>Work</Unveil>);
    const host = screen.getByText("Work");
    expect(host.getAttribute("data-reveal")).toBe("sweep");
    expect(host.style.getPropertyValue("--stagger-index")).toBe("2");
  });

  it("stays hidden below the fold until scrolled to", () => {
    let top = 500;
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.dataset.reveal ? new DOMRect(0, top, 300, 100) : new DOMRect(0, 0, 300, 200);
    });
    const { container } = render(
      <div style={{ overflowY: "auto" }}>
        <Unveil variant="rise">Work</Unveil>
      </div>,
    );
    const host = screen.getByText("Work");
    expect(host.dataset.seen).toBe("false");
    top = 50;
    fakeScrollBox(container.firstElementChild as HTMLElement)(450);
    expect(host.dataset.seen).toBeUndefined();
  });
});
