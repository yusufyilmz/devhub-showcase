// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Button } from "../../actions/button";
import { Popover, PopoverContent, PopoverTrigger } from "./Popover";

afterEach(cleanup);

function Example({ className }: { className?: string }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">View options</Button>
      </PopoverTrigger>
      <PopoverContent
        className={className}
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
  it("names a search panel without rendering a visible title", async () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Search</PopoverTrigger>
        <PopoverContent aria-label="Search auctions" collisionPadding={12}>
          <input aria-label="Keywords" />
        </PopoverContent>
      </Popover>,
    );
    expect(await screen.findByRole("dialog", { name: "Search auctions" })).toBeTruthy();
  });

  it("uses density spacing and lets callers remove spacing and elevation", () => {
    const { rerender } = render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "View options" }));
    const panel = screen.getByRole("dialog", { name: "Reading view" });
    expect(panel.classList.contains("gap-sm")).toBe(true);
    expect(panel.classList.contains("p-md")).toBe(true);
    expect(panel.classList.contains("shadow-lg")).toBe(true);

    rerender(<Example className="gap-0 p-0 shadow-none" />);
    expect(panel.classList.contains("gap-sm")).toBe(false);
    expect(panel.classList.contains("p-md")).toBe(false);
    expect(panel.classList.contains("shadow-lg")).toBe(false);
    expect(panel.classList.contains("gap-0")).toBe(true);
    expect(panel.classList.contains("p-0")).toBe(true);
    expect(panel.classList.contains("shadow-none")).toBe(true);
  });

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
