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

  it("sets the fill width from the value", () => {
    const { container } = render(<Progress label="Upload" value={25} />);
    const fill = container.querySelector("[data-slot='progress'] > span") as HTMLElement;
    expect(fill.style.width).toBe("25%");
  });
});
