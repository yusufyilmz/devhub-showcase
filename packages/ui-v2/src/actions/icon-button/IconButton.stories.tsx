import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";

import { IconButton } from "./IconButton";

const meta = {
  args: { "aria-label": "Add project", children: <Plus aria-hidden="true" /> },
  argTypes: {
    size: { control: "select", options: ["xs", "sm", "default", "lg"] },
    variant: { control: "select", options: ["default", "outline", "ghost"] },
  },
  component: IconButton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Actions/Icon Button",
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      {(["default", "outline", "ghost"] as const).map((variant) => (
        <IconButton aria-label={`Add (${variant})`} key={variant} variant={variant}>
          <Plus aria-hidden="true" />
        </IconButton>
      ))}
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true } };
