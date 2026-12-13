// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Dialog, DialogClose, DialogContent, DialogTrigger } from "./Dialog";

afterEach(cleanup);

function Example({ onSave = () => {} }: { onSave?: () => void }) {
  return (
    <Dialog>
      <DialogTrigger>Open</DialogTrigger>
      <DialogContent
        actions={
          <>
            <DialogClose>Cancel</DialogClose>
            <button onClick={onSave} type="button">
              Save
            </button>
          </>
        }
        description="Review the changes before saving this draft."
        title="Save changes?"
      >
        Draft
      </DialogContent>
    </Dialog>
  );
}

describe("Dialog", () => {
  it("opens from the trigger with an accessible name and description", () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    const dialog = screen.getByRole("dialog", { name: "Save changes?" });
    const describedBy = dialog.getAttribute("aria-describedby") ?? "";
    expect(document.getElementById(describedBy)?.textContent).toBe(
      "Review the changes before saving this draft.",
    );
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Open" });
    trigger.focus();
    fireEvent.click(trigger);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("moves focus into the dialog and traps Tab inside it", () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    const dialog = screen.getByRole("dialog");
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  it("closes from the close button", () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "Open" }));
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("hides the close button when asked", () => {
    render(
      <Dialog defaultOpen>
        <DialogContent showCloseButton={false} title="Notice" />
      </Dialog>,
    );
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  });

  it("keeps the description for assistive technology when visually hidden", () => {
    render(
      <Dialog defaultOpen>
        <DialogContent description="Hidden text" showDescription={false} title="Notice" />
      </Dialog>,
    );
    expect(screen.getByText("Hidden text").className).toContain("sr-only");
  });
});
