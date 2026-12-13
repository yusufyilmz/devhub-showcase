// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AgentNotice } from "./AgentNotice";

describe("AgentNotice", () => {
  afterEach(cleanup);

  it("animates only when the host marks a notice as new", () => {
    const { container, rerender } = render(<AgentNotice title="Tip" />);
    expect(container.firstElementChild?.hasAttribute("data-arriving")).toBe(false);
    rerender(<AgentNotice arriving title="Tip" />);
    expect(container.firstElementChild?.hasAttribute("data-arriving")).toBe(true);
  });

  it("runs the action and the dismiss handler, and hides the action when asked", () => {
    const onAction = vi.fn();
    const onDismiss = vi.fn();
    const { rerender } = render(
      <AgentNotice
        actionLabel="Open workspace"
        onAction={onAction}
        onDismiss={onDismiss}
        title="Your private workspace"
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open workspace" }));
    fireEvent.click(screen.getByRole("button", { name: "Dismiss notice" }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onDismiss).toHaveBeenCalledTimes(1);

    rerender(
      <AgentNotice
        actionLabel="Open workspace"
        onAction={onAction}
        showAction={false}
        title="Your private workspace"
      />,
    );
    expect(screen.queryByRole("button", { name: "Open workspace" })).toBeNull();
  });
});
