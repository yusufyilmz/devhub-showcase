// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AppearanceOptions } from "./AppearanceOptions";
import { ControlledAppearanceOptions } from "./ControlledAppearanceOptions";

describe("AppearanceOptions", () => {
  afterEach(cleanup);

  it("labels Royal Indigo without changing its preference key", () => {
    const change = vi.fn();
    render(
      <ControlledAppearanceOptions
        onModeChange={vi.fn()}
        onValueChange={change}
        section={["theme"]}
        values={{}}
      />,
    );
    fireEvent.click(screen.getByText("Royal Indigo"));
    expect(change).toHaveBeenCalledWith("theme", "royal-indigo");
  });

  it("limits a scoped editor to the requested fields without changing personal settings", () => {
    const change = vi.fn();
    const mode = vi.fn();
    render(
      <ControlledAppearanceOptions
        onModeChange={mode}
        onValueChange={change}
        section={["mode", "brand", "font"]}
        values={{ font: "serif" }}
      />,
    );
    expect(screen.queryByRole("searchbox")).toBeNull();
    expect(screen.queryByRole("group", { name: "Corners" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Mode: dark" }));
    expect(mode).toHaveBeenCalledWith("dark");
    fireEvent.click(screen.getByRole("radio", { name: "Copper" }));
    expect(change).toHaveBeenCalledWith("brand", "copper");
    fireEvent.click(screen.getByRole("button", { name: "Font: Page default" }));
    expect(change).toHaveBeenCalledWith("font", undefined);
  });

  it("shows host layout controls in their own category and retains appearance search", () => {
    render(
      <ControlledAppearanceOptions
        layoutControls={<button type="button">Split columns</button>}
        navigation="builder"
        onModeChange={vi.fn()}
        onValueChange={vi.fn()}
        values={{}}
      />,
    );
    expect(screen.getByRole("radiogroup", { name: "Portfolio themes" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Color" }));
    expect(screen.queryByRole("radiogroup", { name: "Portfolio themes" })).toBeNull();
    expect(
      screen.getByRole("group", { name: "Brand palette" }).querySelector(".palette-tile"),
    ).toBeTruthy();
    expect(screen.queryByText("Split columns")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Layout" }));
    expect(screen.getByText("Split columns")).toBeTruthy();
    expect(screen.queryByText("Color mode")).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "spacing" } });
    expect(screen.queryByText("Split columns")).toBeNull();
    expect(screen.getByRole("button", { name: "Spacing: Compact" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Spacing" }));
    expect(screen.getByRole("button", { name: "Corners: Square" })).toBeTruthy();
  });

  it("isolates effect fields and clears an explicit preset back to inherited", () => {
    const change = vi.fn();
    render(
      <ControlledAppearanceOptions
        onModeChange={vi.fn()}
        onValueChange={change}
        section="Effects"
        values={{ "effect-glow-blur": "8px", "effect-intensity": "none" }}
      />,
    );
    expect(screen.queryByRole("group", { name: "Font" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Effect intensity: Page default" }));
    expect(change).toHaveBeenCalledWith("effect-intensity", undefined);
    fireEvent.click(screen.getByRole("button", { name: /Glow/ }));
    expect(
      screen.getByRole("button", { name: "Glow blur: 8px" }).getAttribute("aria-pressed"),
    ).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Glow blur: 38px" }));
    expect(change).toHaveBeenCalledWith("effect-glow-blur", "38px");
  });

  it("draws every value of an effect on its own tile from the shared recipe", () => {
    const { container } = render(
      <ControlledAppearanceOptions
        onModeChange={vi.fn()}
        onValueChange={vi.fn()}
        section="Effects"
        values={{}}
      />,
    );
    for (const name of [/^Glow/, /^Ambient shadow/, /^Materials/, /^Motion accessibility/]) {
      fireEvent.click(screen.getByRole("button", { name }));
    }
    const tile = screen.getByRole("button", { name: "Glow blur: 38px" });
    const chip = tile.querySelector<HTMLElement>(".v2-effect-preview");
    expect(chip?.style.getPropertyValue("--effect-glow-blur")).toBe("38px");
    expect(chip?.querySelector("i")?.getAttribute("data-elevation")).toBe("glow");
    expect(chip?.getAttribute("aria-hidden")).toBe("true");
    const inherited = screen.getByRole("button", { name: "Glow blur: Default" });
    expect(inherited.getAttribute("aria-pressed")).toBe("true");
    expect(
      inherited
        .querySelector<HTMLElement>(".v2-effect-preview")
        ?.style.getPropertyValue("--effect-glow-blur"),
    ).toBe("");
    expect(container.querySelectorAll(".v2-effect-tiles").length).toBe(4 + 4 + 6 + 6);
  });

  it("previews each gradient with the shared recipe", () => {
    render(<AppearanceOptions />);
    for (const value of ["subtle", "vivid"]) {
      const choice = screen.getByRole("button", { name: new RegExp(`gradient: ${value}`, "i") });
      expect(choice.querySelector(".appearance-sample")?.getAttribute("data-gradient")).toBe(value);
    }
  });

  it("uses a grid, sequenced items, and a spring target to preview effect choices", () => {
    render(
      <ControlledAppearanceOptions
        onModeChange={vi.fn()}
        onValueChange={vi.fn()}
        section="Effects"
        values={{}}
      />,
    );
    for (const name of ["Pattern", "Motion", "Spring"]) {
      fireEvent.click(screen.getByRole("button", { name }));
    }

    const pattern = screen.getByRole("button", { name: "Pattern size: 32px" });
    expect(pattern.querySelector('[data-background-effect="grid"]')).toBeTruthy();

    const stagger = screen.getByRole("button", { name: "Motion stagger: 120ms" });
    expect(stagger.querySelector('[data-slot="effect-stagger-preview"]')?.children).toHaveLength(3);

    const spring = screen.getByRole("button", { name: "Spring mass: 1.5" });
    expect(spring.querySelector('[data-slot="effect-spring-target"]')).toBeTruthy();
  });
});
