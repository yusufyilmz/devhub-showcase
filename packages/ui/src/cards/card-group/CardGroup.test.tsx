// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CardGroup } from "./CardGroup";

describe("CardGroup v2", () => {
  afterEach(cleanup);

  it("dims sibling focus cards from a withFocus list", () => {
    render(
      <CardGroup
        withFocus={[
          { src: "/one.jpg", title: "First" },
          { src: "/two.jpg", title: "Second" },
        ]}
      />,
    );
    expect(screen.getByRole("list")).toBeTruthy();
    expect(screen.getByRole("img", { name: "First" })).toBeTruthy();
    expect(screen.getByText("Second")).toBeTruthy();
    expect(document.querySelectorAll('[data-slot="card"]')).toHaveLength(2);
  });

  it("expands a row from withExpandable", () => {
    render(
      <CardGroup
        withExpandable={[
          { content: "Full notes", id: "a", title: "Alpha" },
          { content: "Other notes", id: "b", title: "Beta" },
        ]}
      />,
    );
    const toggle = screen.getByRole("button", { name: "View Alpha" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Full notes")).toBeTruthy();
  });

  it("renders metric cards from withMetrics", () => {
    render(
      <CardGroup
        withMetrics={[
          {
            change: "+4%",
            detail: "Meets the target",
            direction: "up",
            label: "Growth",
            trend: "Steady",
            value: "4%",
          },
        ]}
      />,
    );
    expect(screen.getByText("Growth")).toBeTruthy();
    expect(screen.getByText("4%")).toBeTruthy();
    expect(screen.getByText("+4%")).toBeTruthy();
    expect(screen.getByText("Steady")).toBeTruthy();
  });
});
