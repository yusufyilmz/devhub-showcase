// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ChatComposer } from "./ChatComposer";

describe("ChatComposer", () => {
  afterEach(cleanup);

  it("only sends a nonblank draft and leaves the draft under host control", () => {
    const onSubmit = vi.fn();
    const props = { onChange: vi.fn(), onSubmit };
    const { rerender } = render(<ChatComposer {...props} value="   " />);
    const field = screen.getByRole("textbox", { name: "Your message" });
    fireEvent.keyDown(field, { key: "Enter" });
    expect(screen.getByRole("button", { name: "Send message" })).toHaveProperty("disabled", true);
    expect(onSubmit).not.toHaveBeenCalled();

    rerender(<ChatComposer {...props} value="Refine my summary" />);
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(onSubmit).toHaveBeenCalledOnce();
    expect(field).toHaveProperty("value", "Refine my summary");
    expect(props.onChange).not.toHaveBeenCalled();
  });

  it("keeps Enter for IME composition and Shift+Enter for another line", () => {
    const onSubmit = vi.fn();
    render(<ChatComposer onChange={vi.fn()} onSubmit={onSubmit} value="A message" />);
    const field = screen.getByRole("textbox");
    expect(fireEvent.keyDown(field, { isComposing: true, key: "Enter" })).toBe(true);
    expect(fireEvent.keyDown(field, { key: "Enter", shiftKey: true })).toBe(true);
    expect(onSubmit).not.toHaveBeenCalled();

    expect(fireEvent.keyDown(field, { key: "Enter" })).toBe(false);
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("keeps focus and draft through generation and lets the host stop", () => {
    const onStop = vi.fn();
    const props = { onChange: vi.fn(), onStop, onSubmit: vi.fn(), value: "Keep my draft" };
    const { rerender } = render(<ChatComposer {...props} />);
    const field = screen.getByRole("textbox");
    field.focus();

    rerender(<ChatComposer {...props} busy />);
    expect(document.activeElement).toBe(field);
    expect(field).toHaveProperty("readOnly", true);
    fireEvent.keyDown(field, { key: "Enter" });
    const stop = screen.getByRole("button", { name: "Stop generating" });
    stop.focus();
    fireEvent.click(stop);
    expect(document.activeElement).toBe(field);
    expect(onStop).toHaveBeenCalledOnce();
    expect(props.onSubmit).not.toHaveBeenCalled();

    rerender(<ChatComposer {...props} />);
    expect(field).toHaveProperty("readOnly", false);
    expect(field).toHaveProperty("value", "Keep my draft");
  });

  it("exposes no active send action when disabled or cancel action without a handler", () => {
    const props = { onChange: vi.fn(), onSubmit: vi.fn(), value: "A draft" };
    const { rerender } = render(<ChatComposer {...props} disabled />);
    expect(screen.getByRole("textbox")).toHaveProperty("disabled", true);
    expect(screen.getByRole("button", { name: "Send message" })).toHaveProperty("disabled", true);

    rerender(<ChatComposer {...props} busy />);
    expect(screen.getByRole("button", { name: "Stop generating" })).toHaveProperty(
      "disabled",
      true,
    );
  });
});
