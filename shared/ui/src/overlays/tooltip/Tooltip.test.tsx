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
  it("keeps the trigger focusable when its hint is disabled", () => {
    render(
      <Tooltip disabled>
        <TooltipTrigger>Preview</TooltipTrigger>
        <TooltipContent>Open the preview</TooltipContent>
      </Tooltip>,
    );
    const trigger = screen.getByRole("button", { name: "Preview" });
    fireEvent.focus(trigger);
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(trigger.getAttribute("aria-describedby")).toBeNull();
  });

  it.each([
    { arrow: undefined, expected: true, setting: "the default" },
    { arrow: false, expected: false, setting: "false" },
  ])("sets arrow visibility to $expected when arrow is $setting", async ({ arrow, expected }) => {
    render(
      <Tooltip>
        <TooltipTrigger>Preview</TooltipTrigger>
        <TooltipContent arrow={arrow}>Open the preview</TooltipContent>
      </Tooltip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Preview" }));
    await screen.findByRole("tooltip");
    expect(Boolean(document.querySelector("[data-slot='tooltip-content'] svg"))).toBe(expected);
  });

  it("tracks a mouse along the trigger edge and keeps touch anchored", async () => {
    render(
      <Tooltip followPointer open>
        <TooltipTrigger>Preview</TooltipTrigger>
        <TooltipContent>Open the preview</TooltipContent>
      </Tooltip>,
    );
    const trigger = screen.getByRole("button", { name: "Preview" });
    const tooltip = (await screen.findByRole("tooltip")).closest("[data-slot='tooltip-content']");
    if (!tooltip) throw new Error("Missing tooltip content");
    expect(tooltip.getAttribute("data-align")).toBe("center");

    fireEvent.pointerMove(trigger, { clientX: 24, pointerType: "mouse" });
    await waitFor(() => expect(tooltip.getAttribute("data-align")).toBe("start"));

    fireEvent.pointerMove(trigger, { clientX: 24, pointerType: "touch" });
    await waitFor(() => expect(tooltip.getAttribute("data-align")).toBe("center"));
  });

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
