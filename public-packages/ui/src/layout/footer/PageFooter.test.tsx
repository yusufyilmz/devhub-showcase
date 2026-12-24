// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { PageFooter } from "./index";

describe("PageFooter", () => {
  afterEach(cleanup);

  it("shows only what the host supplies", () => {
    render(
      <PageFooter
        action={<a href="/sell">Sell an item</a>}
        brand={<a href="/tr">Market</a>}
        copyright="© Market"
        description="Every object has a story."
        groups={[{ links: [{ href: "/terms", label: "Terms" }], title: "Policies" }]}
        navigationLabel="Site links"
      />,
    );
    const footer = screen.getByRole("contentinfo");
    expect(footer.textContent).not.toMatch(/studio/i);
    expect(footer.querySelector('[data-slot="brand"]')).toBeNull();
    for (const name of ["Market", "Sell an item", "Terms"])
      expect(within(footer).getByRole("link", { name })).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "Site links" })).toBeTruthy();
    expect(screen.getByText("© Market")).toBeTruthy();
  });

  it("adds no copyright of its own", () => {
    render(<PageFooter brand="Market" />);
    expect(screen.getByRole("contentinfo").textContent).not.toContain("©");
  });

  it("provides MyStudio defaults for platform layouts", () => {
    render(
      <PageFooter
        createHref="/studio/sites/new"
        footerGroups={[{ links: [{ href: "/plans", label: "Plans" }], title: "Studio" }]}
        homeHref="/tr"
        variant="platform"
      />,
    );
    const footer = screen.getByRole("contentinfo");

    expect(footer.querySelector('[data-slot="brand"]')?.getAttribute("href")).toBe("/tr");
    expect(screen.getByRole("link", { name: "Create your website" }).getAttribute("href")).toBe(
      "/studio/sites/new",
    );
    expect(screen.getByRole("navigation", { name: "Footer navigation" })).toBeTruthy();
    expect(within(footer).getByRole("link", { name: "Plans" })).toBeTruthy();
    expect(footer.textContent).toContain(
      "Build something that feels like you, and manage it all in one place.",
    );
    expect(footer.textContent).toContain(`© ${new Date().getFullYear()} MyStudio`);
    expect(footer.className).toContain("bg-card");
  });

  it("offers translated theme modes beside the language control", () => {
    render(
      <PageFooter
        brand="Market"
        language={<button type="button">Dil</button>}
        themeLabels={{ dark: "Koyu", group: "Tema", light: "Açık", system: "Sistem" }}
      />,
    );
    expect(screen.getByRole("button", { name: "Koyu" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Dil" })).toBeTruthy();
  });

  it("lets host settings replace the default controls", () => {
    render(<PageFooter brand="Market" settings={<button type="button">Palette</button>} />);
    expect(screen.getAllByRole("button").map((button) => button.textContent)).toEqual(["Palette"]);
  });

  it("lets the host set the surface and content width", () => {
    render(<PageFooter brand="Market" className="bg-card" contentClassName="max-w-[86rem]" />);
    const footer = screen.getByRole("contentinfo");
    expect(footer.classList.contains("bg-card")).toBe(true);
    const content = footer.firstElementChild as HTMLElement;
    expect(content.classList.contains("max-w-[86rem]")).toBe(true);
    expect(content.classList.contains("max-w-[1200px]")).toBe(false);
  });
});
