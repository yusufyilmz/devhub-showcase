// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  afterEach(cleanup);

  it("exposes the title as a heading", () => {
    render(<EmptyState description="Add one to start." title="No projects yet" />);
    expect(screen.getByRole("heading", { name: "No projects yet" })).toBeTruthy();
  });

  it("hides the decorative icon from assistive tech", () => {
    const { container } = render(<EmptyState icon={<span>+</span>} title="Empty" />);
    const tile = container.querySelector("[data-slot='empty-state-icon']");
    expect(tile?.getAttribute("aria-hidden")).toBe("true");
  });

  it("renders the action slot", () => {
    render(<EmptyState actions={<button type="button">Add project</button>} title="Empty" />);
    expect(screen.getByRole("button", { name: "Add project" })).toBeTruthy();
  });
});
