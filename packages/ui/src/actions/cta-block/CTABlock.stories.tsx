import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight } from "lucide-react";

import { StudioButton } from "../studio-button";
import { CTABlock } from "./CTABlock";

const meta = {
  args: {
    actions: (
      <StudioButton endIcon={<ArrowUpRight />} variant="default">
        Send a project brief
      </StudioButton>
    ),
    description: "Tell me what you’re working on and we’ll find the next step.",
    headingId: "cta-block-heading",
    title: "Have a project in mind?",
  },
  component: CTABlock,
  tags: ["autodocs"],
  title: "UI/Actions/CTA Block",
} satisfies Meta<typeof CTABlock>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Standard: Story = {};
export const Landing: Story = { args: { variant: "landing" } };
