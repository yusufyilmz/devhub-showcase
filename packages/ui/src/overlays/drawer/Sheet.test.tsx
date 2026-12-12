// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Button } from "../../actions/button";
import { Sheet, SheetClose, SheetContent, type SheetSide, SheetTrigger } from "./Sheet";

afterEach(cleanup);

function Example({
  side = "right",
  showCloseButton = true,
}: {
  side?: SheetSide;
  showCloseButton?: boolean;
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent
        actions={
          <SheetClose asChild>
            <Button>Apply</Button>
          </SheetClose>
        }
        description="Choose how this workspace looks."
        showCloseButton={showCloseButton}
        side={side}
        title="Display options"
      >
        Theme and density
      </SheetContent>
    </Sheet>
  );
}

describe("Sheet", () => {
  it("opens from the trigger as a dialog named by its title", () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "Open sheet" }));
    const dialog = screen.getByRole("dialog", { name: "Display options" });
    const describedBy = dialog.getAttribute("aria-describedby") ?? "";
    expect(document.getElementById(describedBy)?.textContent).toBe(
      "Choose how this workspace looks.",
    );
  });

  it("moves focus inside and closes on Escape, returning focus to the trigger", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Open sheet" });
    trigger.focus();
    fireEvent.click(trigger);
    expect(screen.getByRole("dialog").contains(document.activeElement)).toBe(true);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("closes from the close button", () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "Open sheet" }));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("hides the close button when asked", () => {
    render(<Example showCloseButton={false} />);
    fireEvent.click(screen.getByRole("button", { name: "Open sheet" }));
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  });

  it("records the side it slides from", () => {
    render(<Example side="left" />);
    fireEvent.click(screen.getByRole("button", { name: "Open sheet" }));
    expect(document.querySelector("[data-slot='sheet-content']")?.getAttribute("data-side")).toBe(
      "left",
    );
  });
});
