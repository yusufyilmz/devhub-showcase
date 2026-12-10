import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../../actions/button";
import { Flex } from "./Flex";

const items = ["Overview", "Projects", "Writing"];

const chip = (label: string) => (
  <span className="rounded-lg border border-border bg-card px-sm py-xs text-sm text-card-foreground">
    {label}
  </span>
);

const meta = {
  args: { direction: "row", gap: "md" },
  component: Flex,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Layout/Flex",
} satisfies Meta<typeof Flex>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <Flex {...args}>{items.map(chip)}</Flex>,
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-xl">
      {(["row", "column"] as const).map((direction) =>
        (["sm", "md", "lg"] as const).map((gap) => (
          <div className="flex flex-col gap-xs" key={`${direction}-${gap}`}>
            <span className="text-xs text-muted-foreground">
              {direction} · {gap}
            </span>
            <Flex direction={direction} gap={gap}>
              {items.map(chip)}
            </Flex>
          </div>
        )),
      )}
    </div>
  ),
};

export const Wrapping: Story = {
  args: { gap: "sm", wrap: true },
  render: (args) => (
    <div className="w-72">
      <Flex {...args}>{[...items, "Contact", "Resume", "Testimonials"].map(chip)}</Flex>
    </div>
  ),
};

const actionLayouts = [
  { direction: "row", gap: "sm" },
  { direction: "row", gap: "lg" },
  { direction: "column", gap: "md" },
] as const;

export const ActionLayouts: Story = {
  render: () => (
    <div className="flex flex-wrap items-start gap-(--spacing-lg)">
      {actionLayouts.map(({ direction, gap }) => (
        <div className="grid gap-(--spacing-sm)" key={`${direction}-${gap}`}>
          <span className="text-muted-foreground text-xs capitalize">
            {direction} · {gap}
          </span>
          <Flex className="items-start" direction={direction} gap={gap}>
            <Button size="sm" variant="outline">
              Secondary action
            </Button>
            <Button size="sm">Primary action</Button>
          </Flex>
        </div>
      ))}
    </div>
  ),
};
