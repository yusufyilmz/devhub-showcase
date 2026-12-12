// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ChatInput } from "./ChatInput";

function renderInput(overrides: Partial<Parameters<typeof ChatInput>[0]> = {}) {
  const props = {
    onChange: vi.fn(),
    onSend: vi.fn(),
    value: "",
    ...overrides,
  };
  render(<ChatInput {...props} />);
  return { field: screen.getByRole("textbox", { name: "Message" }), props };
}

describe("ChatInput", () => {
  afterEach(cleanup);

  it("sends on Enter when there is text", () => {
    const { field, props } = renderInput({ value: "Hello" });
    fireEvent.keyDown(field, { key: "Enter" });
    expect(props.onSend).toHaveBeenCalledTimes(1);
  });

  it("keeps Shift+Enter for a new line and does not send", () => {
    const { field, props } = renderInput({ value: "Hello" });
    const notPrevented = fireEvent.keyDown(field, { key: "Enter", shiftKey: true });
    expect(notPrevented).toBe(true);
    expect(props.onSend).not.toHaveBeenCalled();
  });

  it("does not send an empty or blank message", () => {
    const { field, props } = renderInput({ value: "   " });
    fireEvent.keyDown(field, { key: "Enter" });
    expect(props.onSend).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Send" }).hasAttribute("disabled")).toBe(true);
  });

  it("returns focus to the field after Clear without sending", () => {
    const { field, props } = renderInput({ onClear: vi.fn(), value: "Hello" });
    const clear = screen.getByRole("button", { name: "Clear" });
    clear.focus();
    fireEvent.click(clear);
    expect(document.activeElement).toBe(field);
    expect(props.onClear).toHaveBeenCalledOnce();
    expect(props.onSend).not.toHaveBeenCalled();
  });

  it("reports typing through onChange", () => {
    const { field, props } = renderInput();
    fireEvent.change(field, { target: { value: "Hi" } });
    expect(props.onChange).toHaveBeenCalledWith("Hi");
  });

  it("shows the counter and clears the text with the Clear button", () => {
    const onClear = vi.fn();
    const { props } = renderInput({ maxLength: 1000, onClear, value: "Hello! Could you help me?" });
    expect(screen.getByText("25/1000")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(props.onChange).toHaveBeenCalledWith("");
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it("hides the counter and Clear when the field is empty and blocks input when disabled", () => {
    const { field } = renderInput({ disabled: true, value: "" });
    expect(screen.queryByRole("button", { name: "Clear" })).toBeNull();
    expect(field.hasAttribute("disabled")).toBe(true);
  });
});
