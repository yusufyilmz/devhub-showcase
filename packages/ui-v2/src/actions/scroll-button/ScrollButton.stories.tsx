import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { ScrollButton } from "./ScrollButton";

const meta = {
  args: { direction: "down", onClick: fn() },
  component: ScrollButton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Actions/Scroll Button",
} satisfies Meta<typeof ScrollButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Up: Story = { args: { direction: "up" } };
