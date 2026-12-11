import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleButton } from "./ToggleButton";

const meta = {
  args: { children: "Weekly" },
  component: ToggleButton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Actions/Toggle Button",
} satisfies Meta<typeof ToggleButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = { args: { selected: true } };

export const Disabled: Story = { args: { disabled: true } };
