import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CatalogItemCard } from "./CatalogItemCard";

describe("CatalogItemCard", () => {
  afterEach(cleanup);

  it("renders a selected listing with its preview and independent actions", () => {
    const select = vi.fn();
    render(
      <CatalogItemCard
        kind="template"
        preview={<p>Preview content</p>}
        primaryAction={{ label: "Use template", onClick: select }}
        secondaryAction={{ href: "/templates/olive", label: "View preview" }}
        state="selected"
        status="Selected"
        title="Olive & Ember"
      />,
    );

    expect(screen.getByRole("article").dataset.state).toBe("selected");
    expect(screen.getByRole("heading", { name: "Olive & Ember" })).toBeTruthy();
    expect(screen.getByText("Preview content")).toBeTruthy();
    expect(screen.getByRole("link", { name: "View preview" }).getAttribute("href")).toBe(
      "/templates/olive",
    );
    fireEvent.click(screen.getByRole("button", { name: "Use template" }));
    expect(select).toHaveBeenCalledOnce();
  });

  it("disables both actions for an unavailable listing", () => {
    const select = vi.fn();
    render(
      <CatalogItemCard
        kind="app"
        primaryAction={{ label: "Enable app", onClick: select }}
        secondaryAction={{ href: "/apps/planner", label: "View preview" }}
        state="unavailable"
        title="Planner"
      />,
    );

    for (const button of screen.getAllByRole<HTMLButtonElement>("button")) {
      expect(button.disabled).toBe(true);
      fireEvent.click(button);
    }
    expect(screen.queryByRole("link")).toBeNull();
    expect(select).not.toHaveBeenCalled();
  });
});
