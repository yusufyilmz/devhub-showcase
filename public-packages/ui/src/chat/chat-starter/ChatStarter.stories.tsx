import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { effectCompositionNames } from "../../effects/surface/surface";
import { ChatStarter } from "./ChatStarter";

const meta = {
  args: {
    detail: "Find the right words.",
    icon: "pen",
    layout: "stacked",
    onClick: fn(),
    title: "Refine my summary",
  },
  argTypes: {
    composition: { control: "select", options: ["none", ...effectCompositionNames] },
    icon: { control: "inline-radio", options: ["pen", "lines", "layout"] },
    layout: { control: "inline-radio", options: ["stacked", "row"] },
  },
  component: ChatStarter,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Chat/Chat Starter",
} satisfies Meta<typeof ChatStarter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
};

export const Variants: Story = {
  render: (args) => (
    <div className="grid w-[30rem] grid-cols-2 gap-3">
      <ChatStarter {...args} />
      <ChatStarter {...args} composition="studio-glass" selected />
      <ChatStarter
        {...args}
        composition="ambient-spotlight"
        detail="Make the work shine."
        icon="lines"
        title="Polish project copy"
      />
      <ChatStarter
        {...args}
        composition="premium-beam"
        detail="Bring it all together."
        icon="layout"
        title="Organize my portfolio"
      />
    </div>
  ),
};

export const Row: Story = {
  args: { layout: "row" },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export const Interaction: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /Refine my summary/ }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
