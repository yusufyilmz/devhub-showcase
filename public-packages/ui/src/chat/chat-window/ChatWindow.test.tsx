// @vitest-environment jsdom
import { createRef } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ChatWindow } from "./ChatWindow";

const starters = [
  {
    detail: "See the featured work.",
    icon: "pen" as const,
    prompt: "Show me projects.",
    title: "Featured projects",
  },
];

describe("ChatWindow", () => {
  afterEach(cleanup);

  it("draws the orbit backdrop behind the chat", () => {
    const composer = { onChange: vi.fn(), onSubmit: vi.fn(), value: "" };
    const { container } = render(<ChatWindow composer={composer} title="Welcome" />);

    expect(container.querySelector('[data-background-effect="milky-way"] svg')).toBeTruthy();
  });

  it("uses the supplied heading level and lets the host fill the draft from a starter", () => {
    const composer = { onChange: vi.fn(), onSubmit: vi.fn(), value: "" };
    render(
      <ChatWindow
        composer={composer}
        context="portfolio"
        headingLevel={2}
        note="Answers use published work."
        starters={starters}
        title="What would you like to know"
        titleAccent="about Alex?"
      />,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "What would you like to know about Alex?" }),
    ).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Or try a question" })).toBeTruthy();
    expect(screen.getByText("Answers use published work.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Featured projects/ }));
    expect(composer.onChange).toHaveBeenCalledWith("Show me projects.");
    expect(document.activeElement).toBe(screen.getByRole("textbox"));
    expect(composer.onSubmit).not.toHaveBeenCalled();
  });

  it("keeps the composer mounted as the host opens a scrollable conversation", () => {
    const composer = { onChange: vi.fn(), onSubmit: vi.fn(), value: "My draft" };
    const threadRef = createRef<HTMLElement>();
    const props = { composer, fit: true, starters, threadRef, title: "Welcome" };
    const { rerender } = render(<ChatWindow {...props} />);
    const field = screen.getByRole("textbox");
    field.focus();

    rerender(
      <ChatWindow {...props} started status={<p role="alert">Retry is available</p>}>
        <p>Earlier message</p>
      </ChatWindow>,
    );

    expect(screen.queryByRole("heading", { name: "Welcome" })).toBeNull();
    expect(screen.queryByRole("button", { name: /Featured projects/ })).toBeNull();
    const thread = screen.getByRole("region", { name: "Conversation" });
    expect(threadRef.current).toBe(thread);
    expect(thread.contains(screen.getByText("Earlier message"))).toBe(true);
    expect(thread.contains(field)).toBe(false);
    expect(screen.getByRole("alert").textContent).toBe("Retry is available");
    expect(document.activeElement).toBe(field);
    expect(field).toHaveProperty("value", "My draft");
  });

  it("prevents starter selection when the composer is disabled", () => {
    const composer = { disabled: true, onChange: vi.fn(), onSubmit: vi.fn(), value: "" };
    render(<ChatWindow composer={composer} starters={starters} title="Welcome" />);
    const starter = screen.getByRole("button", { name: /Featured projects/ });
    expect(starter).toHaveProperty("disabled", true);
    fireEvent.click(starter);
    expect(composer.onChange).not.toHaveBeenCalled();
  });
});
