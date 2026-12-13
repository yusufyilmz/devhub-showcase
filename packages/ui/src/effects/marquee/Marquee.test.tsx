// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Marquee } from "./Marquee";

const items = (
  <>
    <a href="/portfolio">Portfolio</a>
    <a href="/shop">Shop</a>
  </>
);

describe("Marquee", () => {
  afterEach(cleanup);

  it("repeats the items once for the loop and hides the copy from assistive tech", () => {
    const { container } = render(<Marquee label="Templates">{items}</Marquee>);

    expect(screen.getByRole("region", { name: "Templates" })).toBeTruthy();
    expect(screen.getAllByRole("link")).toHaveLength(2);
    const copy = container.querySelector("[data-marquee-copy]");
    expect(copy?.getAttribute("aria-hidden")).toBe("true");
    expect(copy?.hasAttribute("inert")).toBe(true);
  });

  it("pauses and plays from its own button", () => {
    const { container } = render(<Marquee label="Templates">{items}</Marquee>);
    const track = container.querySelector("[data-marquee]");
    expect(track?.getAttribute("data-effect-allow-continuous")).toBe("1");
    expect(track?.getAttribute("data-paused")).toBe("false");

    fireEvent.click(screen.getByRole("button", { name: "Pause Templates" }));
    expect(track?.getAttribute("data-paused")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Play Templates" }));
    expect(track?.getAttribute("data-paused")).toBe("false");
  });

  it("inherits its surroundings by default", () => {
    const { container } = render(<Marquee label="Templates">{items}</Marquee>);
    expect(container.querySelector('[data-slot="background"]')).toBeNull();
  });

  it("uses the shared Background recipes for presets", () => {
    const { container, rerender } = render(
      <Marquee label="Templates" variant="ribbon">
        {items}
      </Marquee>,
    );
    const background = container.querySelector('[data-slot="background"]');
    expect(background?.getAttribute("data-surface")).toBe("primary");
    expect(background?.classList.contains("shadow-md")).toBe(true);
    expect(background?.closest('[aria-hidden="true"]')).toBeTruthy();
    expect(screen.getByRole("region", { name: "Templates" }).className).toContain(
      "text-primary-foreground",
    );
    rerender(
      <Marquee label="Templates" variant="tinted">
        {items}
      </Marquee>,
    );
    expect(container.querySelector('[data-slot="background"]')?.getAttribute("data-material")).toBe(
      "iridescent",
    );
  });

  it("lets explicit shared appearance choices override a preset", () => {
    const { container } = render(
      <Marquee label="Templates" material="none" shadow="none" surface="muted" variant="tinted">
        {items}
      </Marquee>,
    );
    const background = container.querySelector('[data-slot="background"]');
    expect(background?.getAttribute("data-surface")).toBe("muted");
    expect(background?.hasAttribute("data-material")).toBe(false);
    expect(background?.classList.contains("shadow-none")).toBe(true);
    expect(screen.getByRole("region", { name: "Templates" }).className).toContain(
      "text-muted-foreground",
    );
  });

  it("uses the shared gradient layer and neutral foreground on a material", () => {
    const { container } = render(
      <Marquee gradient="primary" label="Templates" material="glass" variant="ribbon">
        {items}
      </Marquee>,
    );
    expect(container.querySelector('[data-slot="background"]')?.getAttribute("data-material")).toBe(
      "glass",
    );
    expect(container.querySelector('[data-layer="gradient"]')).toBeTruthy();
    expect(screen.getByRole("region", { name: "Templates" }).className).toContain(
      "text-card-foreground",
    );
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });

  it("takes a loop length in seconds", () => {
    const { container } = render(
      <Marquee duration={40} label="Templates">
        {items}
      </Marquee>,
    );
    const track = container.querySelector("[data-marquee]") as HTMLElement;
    expect(track.style.getPropertyValue("--marquee-duration")).toBe("40s");
  });
});
