import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./Collapsible";

const meta = {
  args: {
    defaultOpen: false,
  },
  component: Collapsible,
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "centered" },
  render: (args) => (
    <Collapsible {...args}>
      <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
      <CollapsibleContent>Manage additional page settings.</CollapsibleContent>
    </Collapsible>
  ),
  tags: ["autodocs"],
  title: "UI V2/Overlays/Collapsible",
} satisfies Meta<typeof Collapsible>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Open: Story = {
  args: { defaultOpen: true },
};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Advanced settings" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText("Manage additional page settings.")).toBeVisible();
  },
};
