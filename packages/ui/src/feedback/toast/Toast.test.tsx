// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Toast } from "./Toast";

describe("Toast", () => {
  afterEach(cleanup);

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
