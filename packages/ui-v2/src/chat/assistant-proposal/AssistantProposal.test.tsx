// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AssistantProposal } from "./AssistantProposal";

describe("AssistantProposal", () => {
  afterEach(cleanup);

  it("shows both copies and reports the apply, edit and discard choices", () => {
    const onApply = vi.fn();
    const onEdit = vi.fn();
    const onDiscard = vi.fn();
    render(
      <AssistantProposal
        currentCopy="Seasonal plates."
        onApply={onApply}
        onDiscard={onDiscard}
        onEdit={onEdit}
        suggestedCopy="Pull up a chair."
      />,
    );
    expect(screen.getByText("Not applied")).toBeTruthy();
    expect(screen.getByText("Now")).toBeTruthy();
    expect(screen.getByText("Pull up a chair.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Apply to draft" }));
    fireEvent.click(screen.getByRole("button", { name: "Edit first" }));
    fireEvent.click(screen.getByRole("button", { name: "Discard" }));
    expect(onApply).toHaveBeenCalledTimes(1);
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(onDiscard).toHaveBeenCalledTimes(1);
  });
});
