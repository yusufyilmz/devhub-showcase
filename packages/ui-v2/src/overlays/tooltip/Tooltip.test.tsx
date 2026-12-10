// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Button } from "../../actions/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./Tooltip";

afterEach(cleanup);

function Example() {
  return (
    <Tooltip delayDuration={0}>
      <TooltipTrigger asChild>
        <Button aria-label="Save for later" size="icon" variant="outline">
          <span aria-hidden>S</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>Save for later</TooltipContent>
    </Tooltip>
  );
}

describe("Tooltip", () => {
  it("shows its label when the trigger receives keyboard focus", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Save for later" });
    trigger.focus();
    expect((await screen.findAllByText("Save for later")).length).toBeGreaterThan(0);
    expect(trigger.getAttribute("data-state")).toMatch(/-open$/);
  });

  it("hides on Escape", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Save for later" });
    trigger.focus();
    await screen.findAllByRole("tooltip");
    fireEvent.keyDown(trigger, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  });
});
