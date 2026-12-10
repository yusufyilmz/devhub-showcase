// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Feedback } from "./Feedback";

describe("Feedback", () => {
  afterEach(cleanup);

  it("uses an alert role for danger and a status role otherwise", () => {
    const { rerender } = render(<Feedback title="Failed" type="danger" />);
    expect(screen.getByRole("alert").getAttribute("data-type")).toBe("danger");
    rerender(<Feedback title="Saved" type="success" />);
    expect(screen.getByRole("status").getAttribute("data-type")).toBe("success");
  });

  it("calls onClose from the dismiss button when showClose is set", () => {
    const onClose = vi.fn();
    render(<Feedback onClose={onClose} showClose title="Saved" />);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("hides the description when showDescription is false", () => {
    render(<Feedback description="Hidden" showDescription={false} title="Title" />);
    expect(screen.queryByText("Hidden")).toBeNull();
  });
});
