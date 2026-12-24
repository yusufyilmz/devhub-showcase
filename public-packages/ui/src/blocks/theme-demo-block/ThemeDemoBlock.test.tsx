// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { themeDemoProps } from "./fixtures";
import { ThemeDemoBlock } from "./ThemeDemoBlock";

describe("ThemeDemoBlock", () => {
  afterEach(cleanup);

  it("highlights both panels on hover", () => {
    const { container } = render(<ThemeDemoBlock {...themeDemoProps} />);
    expect(container.querySelectorAll('[data-slot="card"][data-hover="lift"]')).toHaveLength(2);
  });

  it("repaints its own preview from the picker without an outer provider", () => {
    const { container } = render(<ThemeDemoBlock {...themeDemoProps} />);
    fireEvent.click(screen.getByRole("radio", { name: "magenta" }));
    expect(
      container.querySelector("[data-preview-accent]")?.getAttribute("data-preview-accent"),
    ).toBe("magenta");
  });
});
