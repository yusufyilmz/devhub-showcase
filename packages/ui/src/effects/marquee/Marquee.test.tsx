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
