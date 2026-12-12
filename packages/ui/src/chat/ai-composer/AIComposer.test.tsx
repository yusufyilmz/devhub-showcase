// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AIComposer } from "./AIComposer";

describe("AIComposer", () => {
  afterEach(cleanup);

  it("submits on Enter when idle and shows the retry action after an error", () => {
    const onSubmit = vi.fn();
    const onRetry = vi.fn();
    const { rerender } = render(
      <AIComposer onChange={vi.fn()} onSubmit={onSubmit} value="Polish the hero copy" />,
    );
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Prompt" }), { key: "Enter" });
    expect(onSubmit).toHaveBeenCalledTimes(1);

    rerender(
      <AIComposer
        onChange={vi.fn()}
        onRetry={onRetry}
        onSubmit={onSubmit}
        status="error"
        value="Polish the hero copy"
      />,
    );
    expect(screen.getByText("The request failed. Your prompt is saved.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("keeps the draft and keyboard focus when retry replaces the error", () => {
    const props = { onChange: vi.fn(), onRetry: vi.fn(), onSubmit: vi.fn(), value: "Try again" };
    const { rerender } = render(<AIComposer {...props} status="error" />);
    const retry = screen.getByRole("button", { name: "Retry" });
    retry.focus();
    fireEvent.click(retry);
    rerender(<AIComposer {...props} status="generating" />);
    const field = screen.getByRole("textbox");
    expect(document.activeElement).toBe(field);
    expect(field).toHaveProperty("value", "Try again");
    expect(field).toHaveProperty("readOnly", true);
    expect(props.onRetry).toHaveBeenCalledOnce();
    expect(props.onSubmit).not.toHaveBeenCalled();
  });

  it("disables Send and shows the generating status while a request runs", () => {
    render(<AIComposer onChange={vi.fn()} onSubmit={vi.fn()} status="generating" value="Hi" />);
    expect(screen.getByRole("button", { name: "Send" }).hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("status").textContent).toBe("Generating…");
  });
});
