import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { Button } from "../../actions/button";
import { AnimatedTooltip, type AnimatedTooltipPlacement } from "./AnimatedTooltip";

const meta = {
  args: {
    arrow: true,
    children: <Button variant="outline">Preview</Button>,
    content: "Open the preview",
    placement: "top",
  },
  component: AnimatedTooltip,
  decorators: [
    (Story) => (
      <div className="flex min-h-40 items-center justify-center p-(--spacing-lg)">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI V2/Overlays/Animated Tooltip",
} satisfies Meta<typeof AnimatedTooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Placements: Story = {
  render: (args) => (
    <div className="grid grid-cols-2 gap-(--spacing-xl) p-(--spacing-xl)">
      {(
        ["top", "bottom", "left", "right"] as const satisfies readonly AnimatedTooltipPlacement[]
      ).map((placement) => (
        <AnimatedTooltip {...args} key={placement} open placement={placement}>
          <Button variant="outline">{placement}</Button>
        </AnimatedTooltip>
      ))}
    </div>
  ),
};

export const WithoutArrow: Story = {
  args: { arrow: false, open: true },
};

export const FollowsPointer: Story = {
  args: { followPointer: true, placement: "bottom" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Open: Story = {
  play: async () => {
    await userEvent.tab();
    expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Open the preview");
  },
};

export const Interaction: Story = { ...Open };
