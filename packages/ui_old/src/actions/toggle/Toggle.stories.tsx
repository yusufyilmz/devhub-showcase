import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bold, Italic, Underline } from "lucide-react";
import { expect } from "storybook/test";

import { Toggle } from "./Toggle";

/**
 * A two-state button that can be either on or off.
 */
const meta: Meta<typeof Toggle> = {
  args: {
    disabled: false,
    size: "default",
    variant: "default",
  },
  argTypes: {
    disabled: {
      control: "boolean",
      description: "Whether the toggle is disabled",
    },
    pressed: {
      control: "boolean",
      description: "The pressed state of the toggle",
    },
    size: {
      control: "select",
      description: "The size of the toggle",
      options: ["default", "sm", "lg"],
    },
    variant: {
      control: "select",
      description: "The variant of the toggle",
      options: ["default", "outline"],
    },
  },
  component: Toggle,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  title: "UI Old/Actions/Toggle",
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Toggle {...args} aria-label="Toggle bold">
      <Bold className="h-4 w-4" />
    </Toggle>
  ),
};

export const WithText: Story = {
  render: (args) => (
    <Toggle {...args} aria-label="Toggle italic">
      <Italic className="h-4 w-4" />
      Italic
    </Toggle>
  ),
};

export const Outline: Story = {
  args: {
    variant: "outline",
  },
  render: (args) => (
    <Toggle {...args} aria-label="Toggle underline">
      <Underline className="h-4 w-4" />
    </Toggle>
  ),
};

export const Disabled: Story = { ...Default, args: { disabled: true } };

export const ApprovedStates: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const toggle = canvas.getByRole("button", { name: /^Bold$/ });
    await expect(toggle).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
  },
  render: () => (
    <div className="flex gap-sm">
      <Toggle aria-label="Bold">
        <Bold aria-hidden="true" />
      </Toggle>
      <Toggle aria-label="Bold (pressed)" defaultPressed>
        <Bold aria-hidden="true" />
      </Toggle>
      <Toggle aria-label="Bold (disabled)" disabled>
        <Bold aria-hidden="true" />
      </Toggle>
    </div>
  ),
};
