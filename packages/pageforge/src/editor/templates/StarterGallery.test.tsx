// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { StarterGallery, StartSite } from "./StarterGallery";

describe("Starter gallery", () => {
  afterEach(cleanup);
  it("keeps the setup step and template links consistent from start to configuration", () => {
    const sitesPath = "/studio/sites";
    const { rerender } = render(
      <StartSite hasSites={false} sitesPath={sitesPath}>
        {null}
      </StartSite>,
    );
    const currentStep = () =>
      screen.getByRole("navigation", { name: "Site setup" }).querySelector('[aria-current="step"]');
    expect(currentStep()?.textContent).toContain("Choose a start");
    const preview = `${sitesPath}/templates?starter=restaurant-menu&preview=1`;
    expect(
      screen.getAllByRole("link", { name: "Preview" }).map((link) => link.getAttribute("href")),
    ).toContain(preview);
    rerender(<StarterGallery selected="restaurant-menu" sitesPath={sitesPath} />);
    expect(currentStep()?.textContent).toContain("Make it yours");
    expect(screen.getByRole("link", { name: /Choose a start/ }).getAttribute("href")).toBe(
      `${sitesPath}/templates`,
    );
    expect(screen.getByRole("link", { name: "Open live preview" }).getAttribute("href")).toBe(
      preview,
    );
  });

  it("filters by category and search without changing the use or preview destination", () => {
    render(<StarterGallery sitesPath="/studio/sites" />);
    fireEvent.click(screen.getByRole("button", { name: "Business" }));
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "agency and studio" } });
    expect(screen.getByRole("link", { name: "Use this design" }).getAttribute("href")).toBe(
      "/studio/sites/templates?starter=agency#apply-template",
    );
    expect(screen.getByRole("link", { name: "Preview" }).getAttribute("href")).toContain(
      "starter=agency&preview=1",
    );
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "zzzz" } });
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.getByRole("heading", { name: "Olive & Ember" })).toBeTruthy();
  });
});
