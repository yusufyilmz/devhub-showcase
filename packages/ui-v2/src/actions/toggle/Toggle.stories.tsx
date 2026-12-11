import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { Toggle } from "./Toggle";

const meta = {
  args: { "aria-label": "Bold", children: "B", onPressedChange: fn() },
  component: Toggle,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Actions/Toggle",
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Pressed: Story = { args: { defaultPressed: true } };

export const Disabled: Story = { args: { disabled: true } };
