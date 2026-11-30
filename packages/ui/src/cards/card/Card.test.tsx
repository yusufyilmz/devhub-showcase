// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Card, CardHeader, CardTitle } from "./Card";

describe("Card v2", () => {
  afterEach(cleanup);

  it("renders a plain surface and does not leak feature props onto the DOM", () => {
    render(<Card aria-label="Plain card">Body</Card>);
    const card = screen.getByLabelText("Plain card");
    expect(card.dataset.slot).toBe("card");
    expect(card.textContent).toContain("Body");
    expect(card.hasAttribute("type")).toBe(false);
    expect(card.hasAttribute("withSpotlight")).toBe(false);
    expect(card.hasAttribute("animated")).toBe(false);
  });

  it("follows the pointer with a spotlight layer and ignores touch", () => {
    render(
      <Card aria-label="Spot" spotlight>
        Body
      </Card>,
    );
    const card = screen.getByLabelText("Spot");
    const spotlight = card.querySelector("[data-card-spotlight]");
    expect(spotlight).toBeTruthy();
    fireEvent.pointerMove(card, { clientX: 30, clientY: 16, pointerType: "mouse" });
    fireEvent.pointerMove(card, { clientX: 4, clientY: 4, pointerType: "touch" });
    expect(document.querySelectorAll('[data-slot="card"]')).toHaveLength(1);
  });

  it("opens reveal details and pins them until a second activation or Escape", () => {
    render(
      <Card
        reveal={{
          brief: "Overview",
          heading: <h3>Project</h3>,
          title: "Project",
        }}
      >
        Details
      </Card>,
    );
    const toggle = screen.getByRole("button", { name: "Show details for Project" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    fireEvent.focus(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    fireEvent.pointerDown(toggle);
    fireEvent.click(toggle);
    fireEvent.blur(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Details")).toBeTruthy();
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    fireEvent.focus(toggle);
    fireEvent.click(toggle);
    fireEvent.keyDown(toggle, { key: "Escape" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.querySelectorAll('[data-slot="card"]')).toHaveLength(1);
  });

  it("marks animated and tilt independently and keeps article semantics with asChild", () => {
    const { rerender } = render(
      <Card animated aria-label="Animated">
        Project
      </Card>,
    );
    expect(screen.getByLabelText("Animated").dataset.animated).toBe("true");
    expect(screen.getByLabelText("Animated").dataset.tilt).toBeUndefined();
    rerender(
      <Card asChild withTilt>
        <article aria-label="Tilt card">Project</article>
      </Card>,
    );
    const article = screen.getByRole("article", { name: "Tilt card" });
    expect(article.dataset.slot).toBe("card");
    expect(article.dataset.tilt).toBe("true");
    expect(article.parentElement?.querySelectorAll("article")).toHaveLength(1);
  });

  it("renders hover overlay, tools, text reveal, content and project from props", () => {
    const { rerender } = render(
      <Card
        hoverOverlay={{
          description: "A second frame",
          hoverImage: "/hover.jpg",
          image: "/rest.jpg",
          title: "Frames",
        }}
      />,
    );
    expect(screen.getByRole("heading", { name: "Frames" })).toBeTruthy();
    expect(document.querySelectorAll("img")).toHaveLength(2);

    rerender(<Card tools={{ description: "Editor stack", title: "Tools" }} />);
    expect(screen.getByRole("heading", { name: "Tools" })).toBeTruthy();
    expect(screen.getByText("Editor stack")).toBeTruthy();

    rerender(<Card textReveal={{ revealText: "Hidden copy", text: "Summary" }} />);
    const disclosure = screen.getByRole("button", { name: "Summary" });
    expect(disclosure.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(disclosure);
    expect(disclosure.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Hidden copy")).toBeTruthy();

    rerender(<Card contentOptions={{ description: "A content card", title: "Story" }} />);
    expect(screen.getByText("Story")).toBeTruthy();
    expect(screen.getByText("A content card")).toBeTruthy();

    rerender(<Card project={{ description: "Notes", projectHref: "/demo", title: "Demo" }} />);
    expect(screen.getByRole("link", { name: "View project" }).getAttribute("href")).toBe("/demo");
  });

  it("applies appearance, variant, glow and pattern on the same surface", () => {
    render(
      <Card accent appearance="muted" aria-label="Styled" pattern="dots" variant="glass" withGlow>
        Body
      </Card>,
    );
    const card = screen.getByLabelText("Styled");
    expect(card.className).toContain("bg-gradient");
    expect(card.className).toContain("backdrop-blur");
    expect(card.dataset.glow).toBe("true");
    expect(card.querySelector("[data-card-accent]")).toBeTruthy();
    expect(card.querySelector("[data-card-pattern]")).toBeTruthy();
  });

  it("wraps a hover trigger without adding another card", () => {
    render(
      <Card hoverCard={{ open: true, trigger: <a href="/project">Project preview</a> }}>
        More details
      </Card>,
    );
    expect(screen.getByRole("link", { name: "Project preview" }).getAttribute("data-slot")).toBe(
      "hover-card-trigger",
    );
    expect(screen.getByText("More details")).toBeTruthy();
  });

  it("exposes the shared header slots", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
        </CardHeader>
      </Card>,
    );
    expect(screen.getByText("Title").dataset.slot).toBe("card-title");
  });
});
