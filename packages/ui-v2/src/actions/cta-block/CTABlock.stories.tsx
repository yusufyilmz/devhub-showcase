import type { Meta, StoryObj } from "@storybook/react-vite";

import { StudioButton } from "../studio-button/StudioButton";
import { CTABlock } from "./CTABlock";

const meta = {
  args: {
    actions: (
      <StudioButton endIcon={<span aria-hidden="true">↗</span>}>Send a project brief</StudioButton>
    ),
    description: "Tell me what you're working on and we'll find the next step.",
    headingId: "cta-heading",
    title: "Have a project in mind?",
  },
  component: CTABlock,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Actions/CTABlock",
} satisfies Meta<typeof CTABlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Landing: Story = { args: { variant: "landing" } };

export const Compact: Story = { args: { layout: "compact" } };

export const WithEntrance: Story = { args: { entrance: true } };
