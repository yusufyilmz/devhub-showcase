import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight, Mail, Plus } from "lucide-react";
import { expect } from "storybook/test";

import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  args: {
    children: "Button",
    disabled: false,
    size: "default",
    variant: "default",
  },
  argTypes: {
    children: {
      control: "text",
    },
    disabled: {
      control: "boolean",
    },
    size: {
      control: "select",
      options: ["default", "xs", "sm", "lg", "icon-xs", "icon-sm", "icon", "icon-lg"],
    },
    variant: {
      control: "select",
      options: ["default", "destructive", "outline", "secondary", "ghost", "link"],
    },
  },
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  title: "UI Old/Actions/Button",
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default form of the button, used for primary actions and commands.
 */
export const Default: Story = {};

/**
 * Use the `outline` button to reduce emphasis on secondary actions, such as
 * canceling or dismissing a dialog.
 */
export const Outline: Story = {
  args: {
    variant: "outline",
  },
};

/**
 * Use the `ghost` button is minimalistic and subtle, for less intrusive
 * actions.
 */
export const Ghost: Story = {
  args: {
    variant: "ghost",
  },
};

/**
 * Use the `secondary` button to call for less emphasized actions, styled to
 * complement the primary button while being less conspicuous.
 */
export const Secondary: Story = {
  args: {
    variant: "secondary",
  },
};

/**
 * Use the `destructive` button to indicate errors, alerts, or the need for
 * immediate attention.
 */
export const Destructive: Story = {
  args: {
    variant: "destructive",
  },
};

/**
 * Use the `link` button to reduce emphasis on tertiary actions, such as
 * hyperlink or navigation, providing a text-only interactive element.
 */
export const Link: Story = {
  args: {
    variant: "link",
  },
};

/**
 * Add an icon element to a button to enhance visual communication and
 * providing additional context for the action.
 */
export const WithIcon: Story = {
  args: {
    ...Secondary.args,
  },
  render: (args) => (
    <Button {...args}>
      <Mail data-icon="inline-start" />
      Login with Email Button
    </Button>
  ),
};

export const WithTrailingIcon: Story = {
  render: (args) => (
    <Button {...args}>
      Continue
      <ArrowRight aria-hidden="true" data-icon="inline-end" />
    </Button>
  ),
};

/**
 * Use the `sm` size for a smaller button, suitable for interfaces needing
 * compact elements without sacrificing usability.
 */
export const Small: Story = {
  args: {
    size: "sm",
  },
};

/**
 * Use the `lg` size for a larger button, offering better visibility and
 * easier interaction for users.
 */
export const Large: Story = {
  args: {
    size: "lg",
  },
};

/**
 * Use the "icon" size for a button with only an icon.
 */
export const Icon: Story = {
  args: { "aria-label": "Add", size: "icon" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Add" })).toHaveFocus();
  },
  render: (args) => (
    <Button {...args}>
      <Plus aria-hidden="true" />
    </Button>
  ),
};

export const DisabledIcon: Story = {
  ...Icon,
  args: { ...Icon.args, disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Add" })).toBeDisabled();
  },
};

/**
 * Add the `disabled` prop to prevent interactions with the button.
 */
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const ApprovedVariants: Story = {
  render: () => (
    <div className="grid w-full gap-sm">
      {(["default", "destructive", "ghost", "link", "outline", "secondary"] as const).map(
        (variant) => (
          <div className="flex flex-wrap gap-s" key={variant}>
            {(
              ["default", "lg", "sm", "xs", "icon", "icon-lg", "icon-sm", "icon-xs"] as const
            ).flatMap((size) =>
              [false, true].map((disabled) => (
                <Button
                  aria-label={`${variant} ${size}${disabled ? " disabled" : ""}`}
                  disabled={disabled}
                  key={`${size}-${disabled}`}
                  size={size}
                  variant={variant}
                >
                  {size.startsWith("icon") ? <Plus aria-hidden="true" /> : "Continue"}
                </Button>
              )),
            )}
          </div>
        ),
      )}
    </div>
  ),
};
