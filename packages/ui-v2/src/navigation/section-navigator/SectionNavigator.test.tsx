// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SectionNavigator } from "./SectionNavigator";

describe("SectionNavigator", () => {
  afterEach(cleanup);

  it("names the landmark after its title and lists the section links", () => {
    render(
      <SectionNavigator description="Explore selected work." title="Projects">
        <li>
          <a href="#case-studies">Case studies</a>
        </li>
      </SectionNavigator>,
    );
    const nav = screen.getByRole("navigation", { name: "Projects" });
    expect(nav.textContent).toContain("Explore selected work.");
    expect(screen.getByRole("link", { name: "Case studies" }).getAttribute("href")).toBe(
      "#case-studies",
    );
  });
});
