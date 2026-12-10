import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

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
    (Story) => (
      <Dialog defaultOpen>
        <DialogTrigger asChild>
          <Button variant="outline">Open dialog</Button>
        </DialogTrigger>
        <Story />
      </Dialog>
    ),
  ],
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI v2/Overlays/Dialog",
} satisfies Meta<typeof DialogContent>;
export default meta;
type Story = StoryObj<typeof meta>;

const actions = (
  <>
    <DialogClose asChild>
      <Button variant="outline">Cancel</Button>
    </DialogClose>
    <Button>Save</Button>
  </>
);

export const Default: Story = {
  args: {
    actions,
    children: "Draft · Website homepage",
  },
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-(--spacing-lg) p-(--spacing-lg)">
      {(["sm", "md", "lg"] as const).map((size) => (
        <DialogContent key={size} {...args} actions={actions} size={size} title={`Size ${size}`} />
      ))}
    </div>
  ),
};

export const NoDescription: Story = {
  args: { actions, children: "Draft · Website homepage", showDescription: false },
};

export const Interaction: Story = {
  args: { actions, children: "Draft · Website homepage" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.keyboard("{Escape}");
    await expect(canvas.queryByRole("dialog")).toBeNull();
  },
};
