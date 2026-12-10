import type { Meta, StoryObj } from "@storybook/react-vite";

import { Wordmark } from "./Wordmark";

const meta = {
  args: { initials: "ST" },
  component: Wordmark,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Navigation/Wordmark",
} satisfies Meta<typeof Wordmark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = {};

export const Large: Story = { args: { size: "lg" } };
