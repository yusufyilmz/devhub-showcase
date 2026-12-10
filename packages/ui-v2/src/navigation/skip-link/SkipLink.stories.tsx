import type { Meta, StoryObj } from "@storybook/react-vite";

import { SkipLink } from "./SkipLink";

const meta = {
  args: { href: "#main-content" },
  component: SkipLink,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Skip Link",
} satisfies Meta<typeof SkipLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
