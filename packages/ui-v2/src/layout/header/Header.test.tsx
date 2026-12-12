// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Header } from "./Header";

describe("Header", () => {
  afterEach(cleanup);

  it("renders a banner landmark with the public desktop context by default", () => {
    render(<Header leading="Brand" />);
    const banner = screen.getByRole("banner");
    expect(banner.dataset.context).toBe("public");
    expect(banner.dataset.viewport).toBe("desktop");
  });

  it("places navigation and actions in their own regions", () => {
    render(
      <Header
        actions={<button type="button">Sign in</button>}
        leading="Brand"
        navigation={<nav aria-label="Primary">Links</nav>}
      />,
    );
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeTruthy();
  });

  it("reports the studio context and narrow viewports on the element", () => {
    render(<Header context="studio" viewport="mobile" />);
    const banner = screen.getByRole("banner");
    expect(banner.dataset.context).toBe("studio");
    expect(banner.dataset.viewport).toBe("mobile");
    expect(banner.className).toContain("min-h-[3.75rem]");
  });

  it("renders search beside navigation", () => {
    render(<Header search={<input aria-label="Search" />} />);
    expect(screen.getByRole("textbox", { name: "Search" })).toBeTruthy();
  });

  it("floats as a glass bar and centres navigation between two equal sides", () => {
    render(
      <Header actions="Actions" leading="Brand" navigation={<nav aria-label="Primary">x</nav>} />,
    );
    expect(screen.getByRole("banner").className).toContain("backdrop-blur-2xl");
    expect(screen.getByText("Brand").className).toContain("flex-1");
    expect(screen.getByText("Actions").className).toContain("flex-1");
  });

  it("separates settings from actions with a rule on desktop only", () => {
    const { container, rerender } = render(
      <Header actions="Sign in" settings={<button type="button">Appearance</button>} />,
    );
    expect(screen.getByRole("button", { name: "Appearance" })).toBeTruthy();
    expect(container.querySelector('[data-slot="separator"]')?.getAttribute("aria-hidden")).toBe(
      "true",
    );
    rerender(<Header actions="Sign in" settings="Appearance" viewport="mobile" />);
    expect(container.querySelector('[data-slot="separator"]')).toBeNull();
  });
});
