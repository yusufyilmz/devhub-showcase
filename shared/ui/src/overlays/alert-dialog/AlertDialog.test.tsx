// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Button } from "../../actions/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTrigger,
} from "./AlertDialog";

afterEach(cleanup);

function Example({ onDelete = () => {} }: { onDelete?: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Delete</Button>
      </AlertDialogTrigger>
      <AlertDialogContent
        description="This draft will be permanently deleted."
        title="Delete draft?"
      >
        <AlertDialogCancel asChild>
          <Button variant="outline">Cancel</Button>
        </AlertDialogCancel>
        <AlertDialogAction asChild>
          <Button onClick={onDelete} variant="destructive">
            Delete
          </Button>
        </AlertDialogAction>
      </AlertDialogContent>
    </AlertDialog>
  );
}

describe("AlertDialog", () => {
  it("opens as an alertdialog named by its title and described by its description", () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    const dialog = screen.getByRole("alertdialog", { name: "Delete draft?" });
    const describedBy = dialog.getAttribute("aria-describedby") ?? "";
    expect(document.getElementById(describedBy)?.textContent).toBe(
      "This draft will be permanently deleted.",
    );
  });

  it("moves focus inside the dialog", () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(screen.getByRole("alertdialog").contains(document.activeElement)).toBe(true);
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Delete" });
    trigger.focus();
    fireEvent.click(trigger);
    fireEvent.keyDown(screen.getByRole("alertdialog"), { key: "Escape" });
    expect(screen.queryByRole("alertdialog")).toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("does not close on a click outside the dialog", () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    fireEvent.pointerDown(document.body);
    fireEvent.click(document.body);
    expect(screen.getByRole("alertdialog")).toBeTruthy();
  });

  it("runs the action and closes when the action button is pressed", () => {
    const onDelete = vi.fn();
    render(<Example onDelete={onDelete} />);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("alertdialog")).toBeNull();
  });

  it("closes from Cancel without running the action", () => {
    const onDelete = vi.fn();
    render(<Example onDelete={onDelete} />);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onDelete).not.toHaveBeenCalled();
    expect(screen.queryByRole("alertdialog")).toBeNull();
  });

  it("renders the media icon only when asked", () => {
    const { container, unmount } = render(
      <AlertDialog defaultOpen>
        <AlertDialogContent description="Body" showMedia title="Heads up" />
      </AlertDialog>,
    );
    expect(
      container.ownerDocument.querySelector("[data-slot='alert-dialog-media']"),
    ).not.toBeNull();
    unmount();
    render(
      <AlertDialog defaultOpen>
        <AlertDialogContent description="Body" title="Heads up" />
      </AlertDialog>,
    );
    expect(document.querySelector("[data-slot='alert-dialog-media']")).toBeNull();
  });
});
