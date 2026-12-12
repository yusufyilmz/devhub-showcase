import type { Meta, StoryObj } from "@storybook/react-vite";

import { Eyebrow } from "./Eyebrow";

const meta = {
  args: { children: "Selected work" },
  component: Eyebrow,
  title: "UI Old/Typography/Eyebrow",
} satisfies Meta<typeof Eyebrow>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Inline: Story = { args: { as: "span" } };
