import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTrigger,
} from "./AlertDialog";

const meta = {
  args: {
    description: "This draft will be permanently deleted.",
    showMedia: false,
    size: "default",
    title: "Delete draft?",
  },
  component: AlertDialogContent,
  decorators: [
    (Story, { parameters }) => (
      <AlertDialog defaultOpen={!parameters.startClosed}>
        <AlertDialogTrigger asChild>
          <Button variant="outline">Delete draft</Button>
        </AlertDialogTrigger>
        <Story />
      </AlertDialog>
    ),
  ],
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI V2/Overlays/Alert Dialog",
} satisfies Meta<typeof AlertDialogContent>;
export default meta;
type Story = StoryObj<typeof meta>;

const actions = (
  <>
    <AlertDialogCancel asChild>
      <Button variant="outline">Cancel</Button>
    </AlertDialogCancel>
    <AlertDialogAction asChild>
      <Button variant="destructive">Delete</Button>
    </AlertDialogAction>
  </>
);

export const Default: Story = {
  args: { children: actions },
};

export const Small: Story = {
  args: { children: actions, size: "sm" },
};

export const WithMedia: Story = {
  args: { children: actions, showMedia: true },
};

export const Interaction: Story = {
  args: { children: actions },
  parameters: { startClosed: true },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Delete draft" });
    const portal = within(document.body);
    await userEvent.click(trigger);
    const alert = await portal.findByRole("alertdialog", { name: "Delete draft?" });
    const cancel = within(alert).getByRole("button", { name: "Cancel" });
    await expect(cancel).toHaveFocus();
    await userEvent.click(cancel);
    await waitFor(() => expect(portal.queryByRole("alertdialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const CompactWithMedia: Story = {
  args: { children: actions, showMedia: true, size: "sm" },
  globals: { viewport: { isRotated: false, value: "phone" } },
};
