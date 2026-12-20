// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ThemeChoices } from "./index";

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
});
