// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { AspectRatio } from "./AspectRatio";

describe("AspectRatio", () => {
  afterEach(cleanup);

  it("uses 16:9 by default", () => {
    const { container } = render(<AspectRatio />);
    const box = container.firstElementChild as HTMLElement;
    expect(box.dataset.ratio).toBe("16:9");
    expect(box.className).toContain("aspect-video");
  });

  it("maps each supported ratio to its aspect class", () => {
    const { container, rerender } = render(<AspectRatio ratio="4:3" />);
    expect((container.firstElementChild as HTMLElement).className).toContain("aspect-[4/3]");
    rerender(<AspectRatio ratio="1:1" />);
    expect((container.firstElementChild as HTMLElement).className).toContain("aspect-square");
  });

  it("fills the ratio box with its children", () => {
    render(<AspectRatio>Preview</AspectRatio>);
    const layer = screen.getByText("Preview");
    expect(layer.className).toContain("absolute");
    expect(layer.className).toContain("inset-0");
  });
});
