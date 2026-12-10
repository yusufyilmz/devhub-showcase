// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SectionCard } from "./SectionCard";

afterEach(cleanup);

describe("SectionCard", () => {
  it("wraps a Card with the title, description and body", () => {
    const { container } = render(
      <SectionCard description="Understand your audience." title="Design research">
        Interviews and usability tests.
      </SectionCard>,
    );
    expect(
      container.querySelector("section[data-slot='section-card'] [data-slot='card']"),
    ).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Design research" })).toBeTruthy();
    expect(screen.getByText("Understand your audience.")).toBeTruthy();
    expect(screen.getByText("Interviews and usability tests.")).toBeTruthy();
  });

  it("passes the surface type through to the Card", () => {
    const { container } = render(<SectionCard type="glass">Body</SectionCard>);
    expect(container.querySelector("[data-slot='card']")?.getAttribute("data-type")).toBe("glass");
  });

  it("uses the stack layout so padding and gap come from the card", () => {
    const { container } = render(<SectionCard>Body</SectionCard>);
    expect(container.querySelector("[data-slot='card']")?.getAttribute("data-layout")).toBe(
      "stack",
    );
  });
});
