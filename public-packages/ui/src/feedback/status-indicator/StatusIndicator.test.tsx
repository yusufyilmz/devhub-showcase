// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { StatusIndicator } from "./StatusIndicator";

describe("StatusIndicator", () => {
  afterEach(cleanup);

  it.each([
    ["green", "success"],
    ["blue", "info"],
    ["gray", "neutral"],
    ["red", "error"],
  ] as const)("maps %s to the %s status color", (color, role) => {
    const { container } = render(<StatusIndicator color={color} />);
    expect(container.querySelector("[data-slot='status-dot']")?.classList).toContain(
      `bg-status-${role}`,
    );
  });

  it("hides the decorative dot and keeps the visible label", () => {
    const { container } = render(<StatusIndicator color="red" label="Offline" />);
    expect(container.querySelector("[aria-hidden='true']")).not.toBeNull();
    expect(screen.getByText("Offline")).toBeTruthy();
  });

  it("announces semantic status through a status region", () => {
    render(<StatusIndicator color="blue" label="Syncing" mode="semantic" />);
    expect(screen.getByRole("status").textContent).toContain("Syncing");
  });

  it("records the colour name so the state is readable without the dot", () => {
    const { container } = render(<StatusIndicator color="gray" label="Idle" />);
    expect(
      container.querySelector("[data-slot='status-indicator']")?.getAttribute("data-color"),
    ).toBe("gray");
  });
});
