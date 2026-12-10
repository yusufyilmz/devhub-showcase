import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { StudioButton } from "./StudioButton";

const meta = {
  args: { children: "Continue", onClick: fn() },
  argTypes: {
    appearance: {
      control: "select",
      options: ["classic", "signature", "aurora", "glass", "luminous"],
    },
    effect: { control: "select", options: ["none", "shimmer", "spotlight"] },
    size: { control: "select", options: ["sm", "md", "lg", "xl"] },
    variant: {
      control: "select",
      options: [
        "primary",
        "subtle",
        "default",
        "outline",
        "secondary",
        "ghost",
        "text",
        "link",
        "destructive",
        "unstyled",
      ],
    },
  },
  component: StudioButton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Actions/StudioButton",
} satisfies Meta<typeof StudioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(["primary", "subtle", "outline", "secondary", "ghost", "link"] as const).map((variant) => (
        <StudioButton key={variant} variant={variant}>
          {variant}
        </StudioButton>
      ))}
    </div>
  ),
};

export const Appearances: Story = {
  render: () => (
    <div className="grid gap-3">
      {(["classic", "signature", "aurora", "glass", "luminous"] as const).map((appearance) => (
        <div className="flex items-center gap-3" key={appearance}>
          <StudioButton appearance={appearance}>{appearance}</StudioButton>
        </div>
      ))}
    </div>
  ),
};

export const Effects: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <StudioButton effect="none">None</StudioButton>
      <StudioButton effect="shimmer">Shimmer</StudioButton>
      <StudioButton effect="spotlight">Spotlight</StudioButton>
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true } };

export const Loading: Story = {
  args: { loading: true, loadingLabel: "Working…", startIcon: <span aria-hidden="true">+</span> },
};
