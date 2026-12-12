import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { PageHeader } from "./PageHeader";

describe("PageHeader", () => {
  afterEach(cleanup);

  it("preserves the original sticky, centered title and subtitle", () => {
    const { container } = render(<PageHeader subtitle="Review your recent work." title="Studio" />);

    expect(screen.getByRole("heading", { level: 2, name: "Studio" })).toBeTruthy();
    expect(screen.getByText("Review your recent work.")).toBeTruthy();
    expect(container.firstElementChild?.classList.contains("sticky")).toBe(true);
    expect(container.firstElementChild?.classList.contains("text-center")).toBe(true);
  });

  it("renders the opt-in heading with context and actions", () => {
    render(
      <PageHeader
        actions={<button type="button">New project</button>}
        breadcrumb={<a href="/workspace">Workspace</a>}
        heading={{
          description: "Manage and organize your projects in one place.",
          eyebrow: "WORKSPACE",
          level: 1,
          title: "My projects",
        }}
        variant="composition"
      />,
    );

    expect(screen.getByRole("heading", { level: 1, name: "My projects" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Workspace" })).toBeTruthy();
    expect(screen.getByText("WORKSPACE")).toBeTruthy();
    expect(screen.getByText("Manage and organize your projects in one place.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "New project" })).toBeTruthy();
  });

  it("keeps supplied content and actions without creating another heading", () => {
    render(
      <PageHeader actions={<button type="button">Settings</button>} variant="composition">
        <p>Custom page content</p>
      </PageHeader>,
    );

    expect(screen.queryByRole("heading")).toBeNull();
    expect(screen.getByText("Custom page content")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Settings" })).toBeTruthy();
  });
});
