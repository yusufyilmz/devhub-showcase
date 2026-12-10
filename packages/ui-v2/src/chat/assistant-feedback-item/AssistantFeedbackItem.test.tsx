// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AssistantFeedbackItem } from "./AssistantFeedbackItem";

describe("AssistantFeedbackItem", () => {
  afterEach(cleanup);

  it("asks for input and opens the editor for the section", () => {
    const onEdit = vi.fn();
    render(
      <ul>
        <AssistantFeedbackItem
          field="Summary"
          issue="No audience supplied"
          onEdit={onEdit}
          recommendation="Describe who benefits from your work."
        />
      </ul>,
    );
    expect(screen.getByText("Needs your facts or decision")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Open editor to review summary" }));
    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  it("hides the edit action for a supported improvement when asked", () => {
    render(
      <ul>
        <AssistantFeedbackItem
          field="Summary"
          issue="Clear tone"
          onEdit={vi.fn()}
          recommendation="Review any proposed edit below."
          resolution="supported"
          showEditAction={false}
        />
      </ul>,
    );
    expect(screen.getByText("Supported improvement")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
