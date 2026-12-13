// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Resizable } from "./Resizable";

describe("Resizable", () => {
  afterEach(cleanup);

  it("renders both panels with a named separator", () => {
    const { container } = render(
      <Resizable
        first={<p>Navigation</p>}
        handleLabel="Resize navigation"
        second={<p>Preview</p>}
      />,
    );

    expect(screen.getByText("Navigation")).toBeTruthy();
    expect(screen.getByText("Preview")).toBeTruthy();
    expect(screen.getByRole("separator", { name: "Resize navigation" })).toBeTruthy();
    expect(container.querySelector("[data-slot='resizable']")?.getAttribute("data-split")).toBe(
      "default",
    );
  });

  it("keeps the grip decorative and hidden from assistive technology", () => {
    const { container } = render(
      <Resizable first="A" handleLabel="Resize" second="B" withHandle />,
    );
    const grip = container.querySelector("[data-slot='resizable-handle'] [aria-hidden='true']");
    expect(grip).not.toBeNull();
  });

  it("omits the grip when withHandle is false", () => {
    const { container } = render(
      <Resizable first="A" handleLabel="Resize" second="B" withHandle={false} />,
    );
    expect(
      container.querySelector("[data-slot='resizable-handle'] [aria-hidden='true']"),
    ).toBeNull();
  });

  it("uses the resized split and vertical orientation when asked", () => {
    const { container } = render(
      <Resizable
        first="A"
        handleLabel="Resize"
        orientation="vertical"
        second="B"
        split="resized"
      />,
    );
    const group = container.querySelector("[data-slot='resizable']");
    expect(group?.getAttribute("data-split")).toBe("resized");
    expect(group?.getAttribute("data-orientation")).toBe("vertical");
  });
});
