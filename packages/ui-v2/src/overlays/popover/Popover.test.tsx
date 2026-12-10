// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Button } from "../../actions/button";
import { Popover, PopoverContent, PopoverTrigger } from "./Popover";

afterEach(cleanup);

function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">View options</Button>
      </PopoverTrigger>
      <PopoverContent
        description="Choose how content appears in your workspace."
        title="Reading view"
      >
        <Button size="sm" variant="ghost">
          Compact
        </Button>
      </PopoverContent>
    </Popover>
  );
}

describe("Popover", () => {
  it("opens from its trigger and shows the panel content", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "View options" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(trigger);
    expect(await screen.findByText("Reading view")).toBeTruthy();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });

  it("moves focus into the panel", async () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "View options" }));
    const compact = await screen.findByRole("button", { name: "Compact" });
    await waitFor(() =>
      expect(compact.closest("[role='dialog']")?.contains(document.activeElement)).toBe(true),
    );
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "View options" });
    trigger.focus();
    fireEvent.click(trigger);
    const panel = await screen.findByText("Reading view");
    fireEvent.keyDown(panel, { key: "Escape" });
    await waitFor(() => expect(screen.queryByText("Reading view")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("closes on a pointer press outside the panel", async () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "View options" }));
    await screen.findByText("Reading view");
    fireEvent.pointerDown(document.body);
    fireEvent.click(document.body);
    await waitFor(() => expect(screen.queryByText("Reading view")).toBeNull());
  });
});
