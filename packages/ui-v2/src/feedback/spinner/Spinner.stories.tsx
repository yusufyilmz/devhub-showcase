import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Spinner } from "./Spinner";

const meta = {
  args: { label: "Loading projects" },
  component: Spinner,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole("status", { name: args.label })).toBeVisible();
  },
};

export const ReducedMotion: Story = {
  render: (args) => (
    <div data-motion="reduced">
      <Spinner {...args} />
    </div>
  ),
};
