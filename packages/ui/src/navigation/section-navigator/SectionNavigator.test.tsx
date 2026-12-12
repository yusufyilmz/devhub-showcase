// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SectionNavigator } from "./SectionNavigator";

describe("SectionNavigator", () => {
  afterEach(cleanup);

  it("lists a marker link for each section and labels the landmark", () => {
    render(
      <SectionNavigator
        sections={[
          { description: "Recent projects", id: "work", title: "Selected work" },
          { id: "contact", title: "Contact" },
        ]}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "Page sections" });
    expect(nav.getAttribute("data-slot")).toBe("section-navigator");
    expect(screen.getByRole("link", { name: "Go to Selected work" }).getAttribute("href")).toBe(
      "#work",
    );
    expect(screen.getByRole("link", { name: "Go to Contact" })).toBeTruthy();
  });

  it("renders nothing for fewer than two sections", () => {
    const { container } = render(
      <SectionNavigator sections={[{ id: "intro", title: "Introduction" }]} />,
    );
    expect(container.innerHTML).toBe("");
  });
});
