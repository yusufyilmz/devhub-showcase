// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SectionNavigatorItem } from "./SectionNavigatorItem";

describe("SectionNavigatorItem", () => {
  afterEach(cleanup);

  it("marks only the active section as the current location", () => {
    render(
      <ul>
        <SectionNavigatorItem href="#projects" state="active">
          Projects
        </SectionNavigatorItem>
        <SectionNavigatorItem href="#case-studies">Case studies</SectionNavigatorItem>
      </ul>,
    );
    expect(screen.getByRole("link", { name: "Projects" }).getAttribute("aria-current")).toBe(
      "location",
    );
    expect(
      screen.getByRole("link", { name: "Case studies" }).getAttribute("aria-current"),
    ).toBeNull();
  });
});
