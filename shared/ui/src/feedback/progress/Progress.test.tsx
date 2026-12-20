// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Progress } from "./Progress";

describe("Progress", () => {
  afterEach(cleanup);

  it("announces a named progressbar with its clamped value", () => {
    render(<Progress label="Upload" value={150} />);
    const bar = screen.getByRole("progressbar", { name: "Upload" });
    expect(bar.getAttribute("aria-valuenow")).toBe("100");
  });

  it("omits aria-valuenow while indeterminate", () => {
    render(<Progress indeterminate="animated" label="Syncing" />);
    const bar = screen.getByRole("progressbar", { name: "Syncing" });
    expect(bar.hasAttribute("aria-valuenow")).toBe(false);
    expect(bar.querySelector('[data-slot="progress-stripes"]')).not.toBeNull();
    expect(bar.querySelector('[data-slot="progress-static-mark"]')).not.toBeNull();
  });

  it("uses the same static loading artwork for explicit static and animated fallback", () => {
    const { rerender } = render(<Progress indeterminate="static" label="Waiting" />);
    const bar = screen.getByRole("progressbar", { name: "Waiting" });
    const staticPattern = bar.querySelector('[data-slot="progress-static-mark"]');
    expect(staticPattern?.className).toContain("repeating-linear-gradient");
    expect(staticPattern?.childElementCount).toBe(3);
    expect(bar.querySelector('[data-slot="progress-stripes"]')).toBeNull();

    rerender(<Progress indeterminate="animated" label="Waiting" />);
    const fallback = bar.querySelector('[data-slot="progress-static-mark"]');
    expect(fallback?.className).toContain(staticPattern?.className);
    expect(fallback?.childElementCount).toBe(3);
  });

  it("sets the fill width from the value", () => {
    const { container } = render(<Progress label="Upload" value={25} />);
    const fill = container.querySelector("[data-slot='progress'] > span") as HTMLElement;
    expect(fill.style.width).toBe("25%");
  });

  it("announces the current step out of the total for segments", () => {
    render(<Progress active={2} count={4} variant="segments" />);
    const bar = screen.getByRole("progressbar", { name: "Slide 2 of 4" });
    expect(bar.getAttribute("aria-valuenow")).toBe("2");
    expect(bar.getAttribute("aria-valuemax")).toBe("4");
  });

  it("draws one segment per step and widens only the active one", () => {
    const { container } = render(<Progress active={3} count={5} variant="segments" />);
    const segments = container.querySelectorAll("span[aria-hidden]");
    expect(segments).toHaveLength(5);
    const wide = Array.from(segments).filter((segment) => segment.className.includes("w-10"));
    expect(wide).toHaveLength(1);
    expect(wide[0]?.getAttribute("data-active")).toBe("true");
  });

  it("clamps an out-of-range active step to the last segment", () => {
    render(<Progress active={5} count={3} variant="segments" />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("3");
  });
});
