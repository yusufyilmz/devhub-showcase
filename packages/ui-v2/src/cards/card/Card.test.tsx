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
});
