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

  it("supports portfolio navigation and a menu trigger together on tablet", () => {
    render(
      <Header
        actions={<button type="button">Open menu</button>}
        context="portfolio"
        leading="Portfolio"
        navigation={<nav aria-label="Sections">About</nav>}
        viewport="tablet"
      />,
    );

    const banner = screen.getByRole("banner");
    expect(banner.dataset.context).toBe("portfolio");
    expect(banner.dataset.viewport).toBe("tablet");
    expect(screen.getByRole("navigation", { name: "Sections" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Open menu" })).toBeTruthy();
  });

  it("renders search beside navigation", () => {
    render(<Header search={<input aria-label="Search" />} />);
    expect(screen.getByRole("textbox", { name: "Search" })).toBeTruthy();
  });

  it("lets the caller override tablet padding and gap", () => {
    render(<Header className="gap-0 px-0" viewport="tablet" />);
    const { classList } = screen.getByRole("banner");
    expect(classList.contains("gap-s")).toBe(false);
    expect(classList.contains("px-md")).toBe(false);
    expect(classList.contains("px-(--spacing-md)")).toBe(false);
    expect(classList.contains("gap-0")).toBe(true);
    expect(classList.contains("px-0")).toBe(true);
    expect(classList.contains("py-s")).toBe(true);
  });

  it("floats as a glass bar and centres navigation between two equal sides", () => {
    render(
      <Header actions="Actions" leading="Brand" navigation={<nav aria-label="Primary">x</nav>} />,
    );
    const banner = screen.getByRole("banner");
    expect(banner.getAttribute("data-material")).toBe("floating");
    expect(banner.className).toContain("rounded-2xl");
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
