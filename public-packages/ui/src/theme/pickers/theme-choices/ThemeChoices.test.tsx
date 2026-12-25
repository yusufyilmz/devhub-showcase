// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ThemeChoices } from "./ThemeChoices";

describe("ThemeChoices", () => {
  afterEach(cleanup);

  it("uses the supplied theme IDs and never clears the active choice", () => {
    const onValueChange = vi.fn();
    render(
      <ThemeChoices
        label="Store style"
        onValueChange={onValueChange}
        options={[
          { label: "Ink", value: "ink" },
          { description: "Warm paper", label: "Linen", value: "linen" },
        ]}
        value="ink"
      />,
    );
    fireEvent.click(screen.getByRole("radio", { checked: true, name: "Ink" }));
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("radio", { name: "Linen" }));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("linen");
    expect(screen.getByRole("radio", { checked: true, name: "Ink" })).toBeTruthy();
  });

  it("exposes localized labels for color swatches", () => {
    const onValueChange = vi.fn();
    render(
      <ThemeChoices
        label="Renk"
        onValueChange={onValueChange}
        options={[
          { color: "green", label: "Yeşil", value: "green" },
          { color: "blue", label: "Mavi", value: "blue" },
        ]}
        value="green"
        variant="swatch"
      />,
    );
    fireEvent.click(screen.getByRole("radio", { name: "Mavi" }));
    expect(onValueChange).toHaveBeenCalledWith("blue");
  });

  it("puts an option's data attributes on its sample or swatch", () => {
    const attributes = { "data-portfolio-theme": "paper" } as const;
    const { rerender } = render(
      <ThemeChoices
        label="Styles"
        onValueChange={() => undefined}
        options={[{ attributes, label: "Paper", value: "paper" }]}
        value="paper"
      />,
    );
    expect(screen.getByText("Aa").getAttribute("data-portfolio-theme")).toBe("paper");
    rerender(
      <ThemeChoices
        label="Styles"
        onValueChange={() => undefined}
        options={[{ attributes, color: "green", label: "Paper", value: "paper" }]}
        value="paper"
        variant="swatch"
      />,
    );
    expect(screen.getByRole("radio", { name: "Paper" }).getAttribute("data-portfolio-theme")).toBe(
      "paper",
    );
  });
});
