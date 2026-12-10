import type { Meta, StoryObj } from "@storybook/react-vite";

import { Brand } from "./Brand";

const meta = {
  args: { href: "#", label: "mydevstudio." },
  component: Brand,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Navigation/Brand",
} satisfies Meta<typeof Brand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Platform: Story = {};

export const Portfolio: Story = { args: { initials: "YY.", kind: "portfolio" } };

export const Mark: Story = { args: { kind: "mark", label: "mydevstudio home" } };
