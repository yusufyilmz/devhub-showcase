// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Alert } from "./Alert";

describe("Alert", () => {
  afterEach(cleanup);

  it("announces a default alert as a status region", () => {
    render(<Alert description="Review your changes." title="Draft update" />);
    expect(screen.getByRole("status").textContent).toContain("Draft update");
  });

  it("uses an alert role for destructive messages", () => {
    render(<Alert title="Save failed" variant="destructive" />);
    expect(screen.getByRole("alert").getAttribute("data-variant")).toBe("destructive");
  });

  it("hides the description when showDescription is false", () => {
    render(<Alert description="Hidden text" showDescription={false} title="Title" />);
    expect(screen.queryByText("Hidden text")).toBeNull();
  });

  it("uses the destructive tint independently of the icon foreground", () => {
    render(<Alert title="Save failed" variant="destructive" />);
    const tile = screen.getByRole("alert").firstElementChild;
    expect(tile?.classList.contains("bg-destructive/14")).toBe(true);
    expect(tile?.classList.contains("text-destructive-text")).toBe(true);
  });
});
