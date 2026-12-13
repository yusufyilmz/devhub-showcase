// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Paper } from "./Paper";

describe("Paper", () => {
  afterEach(cleanup);

  it("renders its title as plain text and its content in a group", () => {
    render(
      <Paper title="Workspace settings">
        <p>Manage your pages.</p>
      </Paper>,
    );
    const title = screen.getByText("Workspace settings");
    expect(title.tagName).toBe("P");
    expect(screen.queryByRole("heading")).toBeNull();
    expect(screen.getByText("Manage your pages.")).toBeTruthy();
  });

  it("renders a heading when a title level is given", () => {
    render(<Paper title="Workspace settings" titleLevel={3} />);
    expect(screen.getByRole("heading", { level: 3, name: "Workspace settings" })).toBeTruthy();
  });

  it("hides the title when showTitle is false", () => {
    render(<Paper showTitle={false} title="Hidden" />);
    expect(screen.queryByText("Hidden")).toBeNull();
  });

  it("uses the xl radius when requested", () => {
    const { container } = render(<Paper borderRadius="xl" />);
    expect((container.firstElementChild as HTMLElement).className).toContain("rounded-xl");
  });

  it("draws the accent line by default and lets it be turned off", () => {
    const { container, rerender } = render(<Paper />);
    expect(container.querySelector("[data-slot='paper-accent']")).not.toBeNull();
    rerender(<Paper showAccent={false} />);
    expect(container.querySelector("[data-slot='paper-accent']")).toBeNull();
  });

  it("switches to the glass and enhanced surfaces", () => {
    const { container, rerender } = render(<Paper glass />);
    expect((container.firstElementChild as HTMLElement).className).toContain("backdrop-blur-md");
    rerender(<Paper enhancedSurface />);
    expect((container.firstElementChild as HTMLElement).className).toContain("bg-linear-to-br");
  });

  it("uses one elevation on the outer surface and lets the caller opt out", () => {
    const { rerender } = render(<Paper data-testid="paper" />);
    const paper = screen.getByTestId("paper");
    expect(paper.classList.contains("shadow-md")).toBe(true);

    rerender(<Paper data-testid="paper" glass />);
    expect(paper.classList.contains("shadow-lg")).toBe(true);
    expect(paper.classList.contains("shadow-md")).toBe(false);

    rerender(<Paper className="shadow-none" data-testid="paper" glass />);
    expect(paper.classList.contains("shadow-none")).toBe(true);
    expect(paper.classList.contains("shadow-lg")).toBe(false);
  });
});
