// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CatalogItemCard } from "./CatalogItemCard";

afterEach(cleanup);

describe("CatalogItemCard", () => {
  it("shows the kind label, title, summary and metadata", () => {
    render(
      <CatalogItemCard
        kind="page"
        metadata="Flexible layout"
        summary="Start here."
        title="Your next idea"
      />,
    );
    expect(screen.getByText("Page")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Your next idea" })).toBeTruthy();
    expect(screen.getByText("Start here.")).toBeTruthy();
    expect(screen.getByText("Flexible layout")).toBeTruthy();
  });

  it("marks the state on the root and labels selected and unavailable", () => {
    const { rerender, container } = render(
      <CatalogItemCard kind="app" state="selected" title="A" />,
    );
    const root = container.querySelector("[data-slot='catalog-item-card']");
    expect(root?.getAttribute("data-state")).toBe("selected");
    expect(root?.classList.contains("shadow-md")).toBe(true);
    expect(root?.classList.contains("border-2")).toBe(true);
    expect(screen.getByText("Selected")).toBeTruthy();

    rerender(<CatalogItemCard kind="app" state="unavailable" title="A" />);
    expect(root?.classList.contains("shadow-md")).toBe(true);
    expect(root?.classList.contains("border-2")).toBe(false);
    expect(screen.getByText("Unavailable")).toBeTruthy();
  });

  it("disables click actions when unavailable", () => {
    const onClick = vi.fn();
    render(
      <CatalogItemCard
        kind="template"
        primaryAction={{ label: "Use template", onClick }}
        state="unavailable"
        title="A"
      />,
    );
    const button = screen.getByRole("button", { name: "Use template" }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders link actions as anchors and calls click actions", () => {
    const onClick = vi.fn();
    render(
      <CatalogItemCard
        kind="content"
        primaryAction={{ href: "/edit", label: "Edit" }}
        secondaryAction={{ label: "Preview", onClick }}
        title="A"
      />,
    );
    expect(screen.getByRole("link", { name: "Edit" }).getAttribute("href")).toBe("/edit");
    fireEvent.click(screen.getByRole("button", { name: "Preview" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
