import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { Button } from "../actions/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../core/alert-dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../core/drawer";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../core/sheet";
import { Input } from "../forms/input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";

const meta = { title: "UI Old/Overlays/Modal Handoffs" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
type Direction = "bottom" | "left" | "right" | "top";

function dialogExample(size: "sm" | "md" | "lg", open = true): Story {
  return {
    render: () => (
      <Dialog defaultOpen={open}>
        <DialogTrigger asChild>
          <Button>Open review</Button>
        </DialogTrigger>
        <DialogContent size={size}>
          <DialogHeader>
            <DialogTitle>Review changes</DialogTitle>
            <DialogDescription>Your changes will be saved as a draft.</DialogDescription>
          </DialogHeader>
          <Input aria-label="Draft name" defaultValue="Project notes" />
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button type="button">Save changes</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
  };
}
export const DialogSmall: Story = dialogExample("sm");
export const DialogLarge: Story = dialogExample("lg");
export const DialogMedium: Story = {
  ...dialogExample("md", false),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open review" });
    await userEvent.click(trigger);
    const body = within(canvasElement.ownerDocument.body);
    const dialog = body.getByRole("dialog", { name: "Review changes" });
    await expect(within(dialog).getByRole("textbox", { name: "Draft name" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

function alertExample(size: "default" | "sm", open = true): Story {
  return {
    render: () => (
      <AlertDialog defaultOpen={open}>
        <AlertDialogTrigger asChild>
          <Button>Delete draft</Button>
        </AlertDialogTrigger>
        <AlertDialogContent size={size}>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this draft?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the draft from your workspace.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
  };
}
export const AlertSmall: Story = alertExample("sm");
export const AlertDefault: Story = {
  ...alertExample("default", false),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Delete draft" });
    await userEvent.click(trigger);
    const body = within(canvasElement.ownerDocument.body);
    const modal = body.getByRole("alertdialog", { name: "Delete this draft?" });
    await expect(within(modal).getByRole("button", { name: "Cancel" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

function drawerExample(direction: Direction, open = true): Story {
  return {
    render: () => (
      <Drawer defaultOpen={open} direction={direction}>
        <DrawerTrigger asChild>
          <Button>Open drawer</Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Draft details</DrawerTitle>
            <DrawerDescription>Review the saved information.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DrawerClose>
            <DrawerClose asChild>
              <Button type="button">Save changes</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    ),
  };
}
export const DrawerBottom: Story = drawerExample("bottom");
export const DrawerTop: Story = drawerExample("top");
export const DrawerLeft: Story = drawerExample("left");
export const DrawerRight: Story = drawerExample("right");
export const DrawerClosed: Story = drawerExample("bottom", false);

function sheetExample(side: Direction, open = true): Story {
  return {
    render: () => (
      <Sheet defaultOpen={open}>
        <SheetTrigger asChild>
          <Button>Open sheet</Button>
        </SheetTrigger>
        <SheetContent side={side}>
          <SheetHeader>
            <SheetTitle>Document settings</SheetTitle>
            <SheetDescription>Choose how this document appears.</SheetDescription>
          </SheetHeader>
          <SheetFooter>
            <SheetClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </SheetClose>
            <SheetClose asChild>
              <Button type="button">Save changes</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    ),
  };
}
export const SheetTop: Story = sheetExample("top");
export const SheetBottom: Story = sheetExample("bottom");
export const SheetLeft: Story = sheetExample("left");
export const SheetRight: Story = sheetExample("right");
export const SheetClosed: Story = sheetExample("right", false);
