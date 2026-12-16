// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { StarterGallery } from "./StarterGallery";

describe("Starter gallery", () => {
  afterEach(cleanup);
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
