// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ThemeScopeProvider } from "../../providers/theme-scope";
import { ColorPicker } from "./ColorPicker";

describe("ColorPicker", () => {
  afterEach(cleanup);

  it("resolves the enclosing theme mode without the appearance dialog", () => {
    const { container } = render(
      <ThemeScopeProvider mode="dark">
        <ColorPicker onChange={vi.fn()} preference="brand" />
      </ThemeScopeProvider>,
    );
    expect(container.querySelector('[data-brand="violet"]')?.getAttribute("data-mode")).toBe(
      "dark",
    );
  });

  it("uses mode-aware brand swatches and clears an explicit color", () => {
    const change = vi.fn();
    const { container } = render(
      <ColorPicker mode="dark" onChange={change} preference="brand" value="violet" />,
    );
    expect(container.querySelector('[data-brand="violet"]')?.getAttribute("data-mode")).toBe(
      "dark",
    );
    expect(screen.getByRole("radio", { checked: true, name: "Violet" })).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Default" }));
    expect(change).toHaveBeenCalledWith(undefined);
  });

  it("starts with the inherited companion and emits the chosen color", () => {
    const change = vi.fn();
    const { container } = render(<ColorPicker onChange={change} preference="companion" />);
    expect(screen.getByRole("radio", { checked: true, name: "Default" })).toBeTruthy();
    expect(container.querySelector("[data-brand]")).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "Violet" }));
    expect(change).toHaveBeenCalledWith("violet");
  });
});
