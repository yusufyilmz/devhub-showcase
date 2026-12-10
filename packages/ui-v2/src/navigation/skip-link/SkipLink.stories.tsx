import type { Meta, StoryObj } from "@storybook/react-vite";

import { SkipLink } from "./SkipLink";

const meta = {
  args: { href: "#main-content" },
  component: SkipLink,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Navigation/SkipLink",
} satisfies Meta<typeof SkipLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
