// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AppearanceOptions, ControlledAppearanceOptions } from "./AppearanceOptions";

describe("AppearanceOptions", () => {
  afterEach(cleanup);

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
      expect(choice.querySelector(".v2-appearance-sample")?.getAttribute("data-gradient")).toBe(
        value,
      );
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
