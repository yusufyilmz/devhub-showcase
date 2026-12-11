// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Card } from "./Card";
import { CardAction, CardDescription, CardHeader, CardTitle } from "./CardParts";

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

  it("keeps an ordinary card static until interaction is requested", () => {
    render(<Card title="Project overview" />);
    expect(screen.getByRole("article").getAttribute("data-interaction")).toBe("static");
  });

  it("keeps an interactive card link native and marks it for the optional press treatment", () => {
    render(
      <Card asChild interaction="lift">
        <a href="/project">Explore the project</a>
      </Card>,
    );
    const link = screen.getByRole("link", { name: "Explore the project" });
    expect(link.getAttribute("href")).toBe("/project");
    expect(link.className).toContain(
      "motion-safe:active:[scale:calc(1_-_0.03*var(--motion-scale,1))]",
    );
    expect(link.getAttribute("data-interaction")).toBe("lift");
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

  it("moves the spotlight with a mouse and leaves it for touch", () => {
    const { container } = render(<Card spotlight="primary" title="Glow" />);
    const card = container.querySelector<HTMLElement>("[data-slot='card']") as HTMLElement;
    fireEvent.pointerMove(card, { clientX: 40, clientY: 12, pointerType: "mouse" });
    expect(card.style.getPropertyValue("--spot-x")).toBe("40px");
    fireEvent.pointerMove(card, { clientX: 90, clientY: 12, pointerType: "touch" });
    expect(card.style.getPropertyValue("--spot-x")).toBe("40px");
  });

  it("lends its surface to a link with asChild", () => {
    render(
      <Card asChild>
        <a href="/work">Selected work</a>
      </Card>,
    );
    const link = screen.getByRole("link", { name: "Selected work" });
    expect(link.getAttribute("data-slot")).toBe("card");
    expect(link.className).toContain("rounded-xl");
  });

  it("composes a header with an action from its parts", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Visitors</CardTitle>
          <CardDescription>Last 30 days</CardDescription>
          <CardAction>+12%</CardAction>
        </CardHeader>
      </Card>,
    );
    expect(screen.getByRole("heading", { name: "Visitors" })).toBeTruthy();
    expect(screen.getByText("+12%").getAttribute("data-slot")).toBe("card-action");
  });
});
