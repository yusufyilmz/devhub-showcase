// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CommentComposer } from "./CommentComposer";

describe("CommentComposer", () => {
  afterEach(cleanup);

  it("keeps a draft when there is no posting handler", () => {
    render(<CommentComposer defaultValue="Keep my draft" />);
    const button = screen.getByRole("button", { name: "Post comment" });
    expect(button.hasAttribute("disabled")).toBe(true);
    fireEvent.submit(button.closest("form")!);
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("Keep my draft");
  });

  it("keeps the post button disabled while the text is blank", () => {
    render(<CommentComposer initials="AR" />);
    expect(
      (screen.getByRole("button", { name: "Post comment" }) as HTMLButtonElement).disabled,
    ).toBe(true);
  });

  it("submits trimmed text and clears an uncontrolled field", () => {
    const onSubmit = vi.fn();
    render(<CommentComposer initials="AR" onSubmit={onSubmit} />);
    const input = screen.getByRole("textbox", { name: "Write a comment" }) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "  Nice work  " } });
    fireEvent.submit(input.closest("form") as HTMLFormElement);
    expect(onSubmit).toHaveBeenCalledWith("Nice work");
    expect(input.value).toBe("");
  });

  it("does not submit while saving and announces the wait", () => {
    const onSubmit = vi.fn();
    const { container } = render(
      <CommentComposer defaultValue="Hello" onSubmit={onSubmit} submitting />,
    );
    const form = container.querySelector("form") as HTMLFormElement;
    fireEvent.submit(form);
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByRole("status", { name: "Posting comment" })).toBeTruthy();
  });

  it("shows a save error as an alert linked to the field", () => {
    render(<CommentComposer defaultValue="Hello" error="Could not post. Try again." />);
    const input = screen.getByRole("textbox", { name: "Write a comment" });
    expect(screen.getByRole("alert").textContent).toBe("Could not post. Try again.");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(screen.getByRole("alert").id);
  });

  it("hides the emoji button in compact layout", () => {
    const { rerender } = render(<CommentComposer onAddEmoji={() => {}} />);
    expect(screen.getByRole("button", { name: "Add emoji" })).toBeTruthy();
    rerender(<CommentComposer compact onAddEmoji={() => {}} />);
    expect(screen.queryByRole("button", { name: "Add emoji" })).toBeNull();
  });
});
