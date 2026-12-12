import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Code } from "./Code";

const meta = {
  args: { children: "pnpm check" },
  argTypes: {
    size: {
      control: "select",
      if: { arg: "type", neq: "inline" },
      options: ["default", "sm", "lg"],
    },
    type: {
      control: "select",
      options: [
        "default",
        "primary",
        "secondary",
        "destructive",
        "success",
        "warning",
        "info",
        "inline",
      ],
    },
  },
  component: Code,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Displays/Code",
} satisfies Meta<typeof Code>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Inline: Story = {
  args: { children: "@shared/ui", type: "inline" },
  render: (args) => (
    <p className="max-w-md text-sm text-foreground">
      Import the component from <Code {...args} /> and pass its props.
    </p>
  ),
};

export const Types: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-sm">
      {(
        ["default", "primary", "secondary", "destructive", "success", "warning", "info"] as const
      ).map((type) => (
        <Code key={type} type={type}>
          pnpm check
        </Code>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-sm">
      <Code size="sm">pnpm check</Code>
      <Code>pnpm check</Code>
      <Code size="lg">pnpm check</Code>
    </div>
  ),
};

export const InSentence: Story = {
  render: () => (
    <p className="max-w-md text-sm text-foreground">
      Import the component from <Code type="inline">@shared/ui/button</Code> and pass its props.
    </p>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ...(
          [
            ["Default", "default"],
            ["Primary", "primary"],
            ["Secondary", "secondary"],
            ["Destructive", "destructive"],
            ["Success", "success"],
            ["Warning", "warning"],
            ["Info", "info"],
          ] as const
        ).map(
          ([label, type]) =>
            [
              label,
              <Code key={type} type={type}>
                pnpm check
              </Code>,
            ] as const,
        ),
        [
          "Small",
          <Code key="small" size="sm">
            pnpm check
          </Code>,
        ],
        [
          "Large",
          <Code key="large" size="lg">
            pnpm check
          </Code>,
        ],
        [
          "Inline",
          <p className="text-sm text-foreground" key="inline">
            Import from <Code type="inline">@shared/ui</Code>.
          </p>,
        ],
      ]}
    />
  ),
};
