// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Card } from "./Card";

afterEach(cleanup);

describe("Card", () => {
  it("renders title, description and body", () => {
    render(
      <Card description="Overview" title="Case study">
        Body copy
      </Card>,
    );
    expect(screen.getByRole("heading", { name: "Case study" })).toBeTruthy();
    expect(screen.getByText("Overview")).toBeTruthy();
    expect(screen.getByText("Body copy")).toBeTruthy();
  });

  it("hides the description and body when their show flags are false", () => {
    render(
      <Card description="Hidden" showBody={false} showDescription={false} title="Shown">
        Hidden body
      </Card>,
    );
    expect(screen.queryByText("Hidden")).toBeNull();
    expect(screen.queryByText("Hidden body")).toBeNull();
    expect(screen.getByText("Shown")).toBeTruthy();
  });

  it("exposes type and layout as data attributes", () => {
    const { container } = render(<Card layout="plain" type="glass" />);
    const card = container.querySelector("[data-slot='card']");
    expect(card?.getAttribute("data-type")).toBe("glass");
    expect(card?.getAttribute("data-layout")).toBe("plain");
  });

  it("renders no decoration layers by default", () => {
    const { container } = render(<Card title="Plain" />);
    expect(container.querySelector("[data-slot='card-accent']")).toBeNull();
    expect(container.querySelector("[data-slot='card-pattern']")).toBeNull();
    expect(container.querySelector("[data-slot='card-backdrop']")).toBeNull();
    expect(container.querySelector("[data-slot='card-spotlight']")).toBeNull();
  });

  it("adds an accent bar, pattern, backdrop and spotlight layer when asked, hidden from assistive tech", () => {
    const { container } = render(
      <Card accent="left" backdrop="accent" pattern="grid" spotlight="primary" title="Decorated" />,
    );
    for (const slot of ["card-accent", "card-pattern", "card-backdrop", "card-spotlight"]) {
      const layer = container.querySelector(`[data-slot='${slot}']`);
      expect(layer?.getAttribute("aria-hidden")).toBe("true");
    }
    expect(screen.getByRole("heading", { name: "Decorated" })).toBeTruthy();
  });

  it("exposes appearance, hover effect, motion and accent as data attributes", () => {
    const { container } = render(
      <Card accent="top" appearance="header" hoverEffect="glow-and-tilt" motion="float" />,
    );
    const card = container.querySelector("[data-slot='card']");
    expect(card?.getAttribute("data-appearance")).toBe("header");
    expect(card?.getAttribute("data-hover-effect")).toBe("glow-and-tilt");
    expect(card?.getAttribute("data-motion")).toBe("float");
    expect(card?.getAttribute("data-accent")).toBe("top");
  });
});
