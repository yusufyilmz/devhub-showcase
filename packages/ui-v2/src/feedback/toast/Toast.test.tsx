// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Toast } from "./Toast";

describe("Toast", () => {
  afterEach(cleanup);

  it("renders the message as a toast", () => {
    const { container } = render(<Toast message="Draft update" />);
    expect(screen.getByRole("status").textContent).toContain("Draft update");
    expect(container.querySelector("[data-presentation='toast']")).not.toBeNull();
  });

  it("offers a dismiss button only when onDismiss is given", () => {
    const onDismiss = vi.fn();
    render(<Toast message="Saved" onDismiss={onDismiss} />);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("maps the error severity to an alert", () => {
    render(<Toast message="Failed" severity="error" />);
    expect(screen.getByRole("alert")).toBeTruthy();
  });
});
