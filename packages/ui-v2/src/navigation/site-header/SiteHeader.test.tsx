// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SiteHeader } from "./SiteHeader";

describe("SiteHeader", () => {
  afterEach(cleanup);

  it("names the page in a heading and keeps the actions beside it", () => {
    render(
      <SiteHeader
        actions={<button type="button">Switch theme</button>}
        leading={<button type="button">Toggle sidebar</button>}
        title="Documents"
      />,
    );

    expect(screen.getByRole("heading", { level: 1, name: "Documents" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Switch theme" })).toBeTruthy();
    expect(screen.getByRole("banner").getAttribute("data-viewport")).toBe("desktop");
  });

  it("stacks its rows on mobile", () => {
    render(<SiteHeader title="Documents" viewport="mobile" />);
    expect(screen.getByRole("banner").className).toContain("flex-col");
  });
});
