import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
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
    (Story) => (
      <AlertDialog defaultOpen>
        <Story />
      </AlertDialog>
    ),
  ],
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI v2/Overlays/AlertDialog",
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
  play: async () => {
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(within(document.body).queryByRole("alertdialog")).toBeNull());
  },
};
