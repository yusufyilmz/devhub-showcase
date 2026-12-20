// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { NavigatorItem } from "./NavigatorItem";

describe("NavigatorItem", () => {
  afterEach(cleanup);

  it("marks only the active section as the current location", () => {
    render(
      <ul>
        <NavigatorItem href="#projects" state="active">
          Projects
        </NavigatorItem>
        <NavigatorItem href="#case-studies">Case studies</NavigatorItem>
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
