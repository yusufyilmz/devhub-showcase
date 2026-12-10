// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Button } from "../../actions/button";
import { Drawer, DrawerClose, DrawerContent, type DrawerDirection, DrawerTrigger } from "./Drawer";

afterEach(cleanup);

function Example({ direction = "bottom" }: { direction?: DrawerDirection }) {
  return (
    <Drawer direction={direction}>
      <DrawerTrigger asChild>
        <Button variant="outline">Display options</Button>
      </DrawerTrigger>
      <DrawerContent
        actions={
          <DrawerClose asChild>
            <Button>Done</Button>
          </DrawerClose>
        }
        description="Choose how this workspace looks."
        direction={direction}
        title="Display options"
      >
        Theme and density
      </DrawerContent>
    </Drawer>
  );
}

describe("Drawer", () => {
  it("opens from the trigger as a dialog named by its title", async () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "Display options" }));
    const dialog = await screen.findByRole("dialog", { name: "Display options" });
    const describedBy = dialog.getAttribute("aria-describedby") ?? "";
    expect(document.getElementById(describedBy)?.textContent).toBe(
      "Choose how this workspace looks.",
    );
  });

  it("requests a close from its action", async () => {
    const onOpenChange = vi.fn();
    render(
      <Drawer onOpenChange={onOpenChange}>
        <DrawerTrigger asChild>
          <Button variant="outline">Display options</Button>
        </DrawerTrigger>
        <DrawerContent
          actions={
            <DrawerClose asChild>
              <Button>Done</Button>
            </DrawerClose>
          }
          description="Choose how this workspace looks."
          title="Display options"
        />
      </Drawer>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Display options" }));
    fireEvent.click(await screen.findByRole("button", { name: "Done" }));
    await waitFor(() => expect(onOpenChange).toHaveBeenLastCalledWith(false));
  });

  it("requests a close on Escape", async () => {
    const onOpenChange = vi.fn();
    render(
      <Drawer defaultOpen onOpenChange={onOpenChange}>
        <DrawerContent description="Choose how this workspace looks." title="Display options" />
      </Drawer>,
    );
    fireEvent.keyDown(await screen.findByRole("dialog"), { key: "Escape" });
    await waitFor(() => expect(onOpenChange).toHaveBeenLastCalledWith(false));
  });

  it("keeps focus inside the drawer when it opens", async () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("button", { name: "Display options" }));
    const dialog = await screen.findByRole("dialog");
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
  });

  it("shows the grab handle for bottom drawers and hides it for side drawers", async () => {
    const { unmount } = render(<Example direction="bottom" />);
    fireEvent.click(screen.getByRole("button", { name: "Display options" }));
    await screen.findByRole("dialog");
    expect(document.querySelector("[data-slot='drawer-handle']")).not.toBeNull();
    unmount();
    cleanup();
    render(<Example direction="right" />);
    fireEvent.click(screen.getByRole("button", { name: "Display options" }));
    await screen.findByRole("dialog");
    expect(document.querySelector("[data-slot='drawer-handle']")).toBeNull();
  });
});
