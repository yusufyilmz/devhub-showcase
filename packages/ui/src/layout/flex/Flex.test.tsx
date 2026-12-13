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

  it("carries its own surface, padding, radius and shadow", () => {
    render(
      <Flex background="card" border="subtle" padding="md" radius="lg" shadow="sm">
        Surface
      </Flex>,
    );
    const flex = screen.getByText("Surface");
    for (const name of ["bg-card", "border-border/75", "p-md", "rounded-lg", "shadow-sm"]) {
      expect(flex.className).toContain(name);
    }
  });

  it("centres children on both axes", () => {
    render(<Flex center>Centred</Flex>);
    expect(screen.getByText("Centred").className).toContain("justify-center");
  });

  it("lets caller spacing utilities replace named gaps and padding", () => {
    render(
      <Flex className="gap-0 p-0 px-sm" padding="md">
        Custom spacing
      </Flex>,
    );
    const { classList } = screen.getByText("Custom spacing");
    expect(classList.contains("gap-md")).toBe(false);
    expect(classList.contains("p-md")).toBe(false);
    expect(classList.contains("gap-0")).toBe(true);
    expect(classList.contains("p-0")).toBe(true);
    expect(classList.contains("px-sm")).toBe(true);
  });
});
