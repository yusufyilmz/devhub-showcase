// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Toast } from "./Toast";

describe("Toast", () => {
  afterEach(cleanup);

  it("uses the readable warning foreground on its tinted icon tile", () => {
    const { container } = render(<Toast title="Check the domain" type="warning" />);
    expect(container.querySelector("[data-slot='toast-icon']")?.classList).toContain(
      "text-warning-text",
    );
  });

  it.each(["info", "success"] as const)("uses the %s status icon and tint", (type) => {
    const { container, rerender } = render(<Toast title="Saved" type={type} />);
    const icon = () => container.querySelector("[data-slot='toast-icon']")?.classList;
    expect(icon()).toContain(`text-status-${type}-icon`);
    expect(icon()).toContain(`bg-status-${type}/15`);
    rerender(<Toast presentation="compact" title="Saved" type={type} />);
    expect(icon()).toContain("bg-transparent");
    expect(icon()).not.toContain(`bg-status-${type}/15`);
  });

  it("keeps the keyboard focus outline on dismissal", () => {
    render(<Toast onClose={vi.fn()} showClose title="Saved" />);
    const button = screen.getByRole("button", { name: "Dismiss" });
    expect(button.classList).toContain("focus-visible:outline-2");
    expect(button.classList).not.toContain("outline-none");
  });

  it.each([
    ["toast", "shadow-lg"],
    ["compact", "shadow-lg"],
    ["inline", "shadow-md"],
  ] as const)("uses the %s surface elevation", (presentation, shadow) => {
    render(<Toast presentation={presentation} title="Saved" />);
    const classes = Array.from(screen.getByRole("status").classList);
    expect(classes.filter((name) => name.startsWith("shadow-"))).toEqual([shadow]);
  });

  it("uses an alert role for danger and a status role otherwise", () => {
    const { rerender } = render(<Toast title="Failed" type="danger" />);
    expect(screen.getByRole("alert").getAttribute("data-type")).toBe("danger");
    rerender(<Toast title="Saved" type="success" />);
    expect(screen.getByRole("status").getAttribute("data-type")).toBe("success");
  });

  it("calls onClose from the dismiss button when showClose is set", () => {
    const onClose = vi.fn();
    render(<Toast onClose={onClose} showClose title="Saved" />);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("hides the description when showDescription is false", () => {
    render(<Toast description="Hidden" showDescription={false} title="Title" />);
    expect(screen.queryByText("Hidden")).toBeNull();
  });

  it("renders a compact message without a description and keeps labeled dismissal", () => {
    const onClose = vi.fn();
    render(
      <Toast
        closeLabel="Dismiss message"
        description="Hidden in compact presentation"
        onClose={onClose}
        presentation="compact"
        showClose
        title="Draft saved"
        type="success"
      />,
    );
    const status = screen.getByRole("status");
    expect(status.textContent).toBe("Draft saved");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss message" }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
