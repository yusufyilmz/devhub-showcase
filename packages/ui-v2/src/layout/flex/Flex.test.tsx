// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Flex } from "./Flex";

describe("Flex", () => {
  afterEach(cleanup);

  it("lays children out in a row with medium gap by default", () => {
    render(<Flex>Item</Flex>);
    const flex = screen.getByText("Item");
    expect(flex.className).toContain("flex");
    expect(flex.className).toContain("flex-row");
    expect(flex.className).toContain("gap-md");
  });

  it("switches direction and gap through its props", () => {
    render(
      <Flex direction="column" gap="lg">
        Stacked
      </Flex>,
    );
    const flex = screen.getByText("Stacked");
    expect(flex.className).toContain("flex-col");
    expect(flex.className).toContain("gap-lg");
  });

  it("renders the requested element and alignment classes", () => {
    render(
      <Flex align="center" aria-label="Pages" as="nav" justify="between" wrap>
        Links
      </Flex>,
    );
    const nav = screen.getByRole("navigation", { name: "Pages" });
    expect(nav.className).toContain("items-center");
    expect(nav.className).toContain("justify-between");
    expect(nav.className).toContain("flex-wrap");
  });
});
