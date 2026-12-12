import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight } from "lucide-react";
import { expect } from "storybook/test";

import { ThemeScope } from "../../theme/theme-scope";
import { Button } from "../button";
import { CTABlock, type CTABlockProps } from "./CTABlock";

const actions = (
  <>
    <Button endIcon={<ArrowUpRight aria-hidden="true" />} presentation="expressive">
      Send a project brief
    </Button>
    <Button presentation="expressive" variant="subtle">
      See recent work
    </Button>
  </>
);

const meta = {
  args: {
    actions,
    description: "Tell me what you're working on and we'll find the next step.",
    eyebrow: "Next step",
    headingId: "cta-heading",
    note: "Replies within two working days",
    title: "Have a project in mind?",
  },
  component: CTABlock,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Actions/CTA Block",
} satisfies Meta<typeof CTABlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Have a project in mind?" })).toBeVisible();
  },
};

export const Landing: Story = { args: { variant: "landing" } };

export const Compact: Story = {
  args: { layout: "compact" },
  render: (args) => (
    <div className="max-w-sm">
      <CTABlock {...args} />
    </div>
  ),
};

export const WithEntrance: Story = { args: { entrance: true } };

export const LandingCompact: Story = {
  args: { layout: "compact", variant: "landing" },
  render: (args) => (
    <div className="max-w-md">
      <CTABlock {...args} />
    </div>
  ),
};

function Board({ mode, ...args }: CTABlockProps & { mode: string }) {
  const id = `cta-${mode}`;
  return (
    <div className="grid gap-lg">
      <CTABlock
        {...args}
        headingId={`${id}-standard`}
        title={`Have a project in mind? (${mode})`}
      />
      <CTABlock
        {...args}
        headingId={`${id}-landing`}
        title={`Let's build what's next (${mode})`}
        variant="landing"
      />
      <div className="grid gap-lg sm:grid-cols-2">
        <CTABlock
          {...args}
          headingId={`${id}-compact`}
          layout="compact"
          title={`Start a project (${mode})`}
        />
        <CTABlock
          {...args}
          headingId={`${id}-landing-compact`}
          layout="compact"
          title={`Say hello (${mode})`}
          variant="landing"
        />
      </div>
    </div>
  );
}

/** Standard, landing and both compact layouts in Light and Dark, as on the Figma board. */
export const AllVariants: Story = {
  render: (args) => (
    <div className="grid gap-xl">
      <ThemeScope className="rounded-xl bg-background p-md" mode="light">
        <Board {...args} mode="Light" />
      </ThemeScope>
      <ThemeScope className="rounded-xl bg-background p-md" mode="dark">
        <Board {...args} mode="Dark" />
      </ThemeScope>
    </div>
  ),
};
