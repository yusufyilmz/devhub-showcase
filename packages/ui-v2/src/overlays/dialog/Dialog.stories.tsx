import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "./Dialog";

const meta = {
  args: {
    description: "Review the changes before saving this draft.",
    size: "md",
    title: "Save changes?",
  },
  component: DialogContent,
  decorators: [
    (Story, { parameters }) => (
      <Dialog defaultOpen={!parameters.startClosed}>
        <DialogTrigger asChild>
          <Button variant="outline">Open dialog</Button>
        </DialogTrigger>
        <Story />
      </Dialog>
    ),
  ],
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI V2/Overlays/Dialog",
} satisfies Meta<typeof DialogContent>;
export default meta;
type Story = StoryObj<typeof meta>;

const actions = (
  <>
    <DialogClose asChild>
      <Button variant="outline">Cancel</Button>
    </DialogClose>
    <DialogClose asChild>
      <Button>Save changes</Button>
    </DialogClose>
  </>
);

export const Default: Story = {
  args: {
    actions,
    children: "Draft · Website homepage",
  },
};

export const Variants: Story = {
  args: { ...Default.args, size: "md" },
};

export const NoDescription: Story = {
  args: { actions, children: "Draft · Website homepage", showDescription: false },
};

export const Interaction: Story = {
  args: { actions, children: "Draft · Website homepage" },
  parameters: { startClosed: true },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open dialog" });
    const portal = within(document.body);
    await userEvent.click(trigger);
    const dialog = within(await portal.findByRole("dialog", { name: "Save changes?" }));
    await expect(dialog.getByRole("button", { name: "Close" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(portal.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const Small: Story = { args: { ...Default.args, size: "sm" } };
export const Large: Story = { args: { ...Default.args, size: "lg" } };

export const Compact: Story = {
  ...Small,
  globals: { viewport: { isRotated: false, value: "phone" } },
};

export const Copper: Story = {
  ...Compact,
  args: { actions, size: "sm" },
  globals: { ...Compact.globals, brand: "copper", mode: "light" },
};
