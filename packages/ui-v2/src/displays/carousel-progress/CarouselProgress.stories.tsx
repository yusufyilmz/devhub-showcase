import type { Meta, StoryObj } from "@storybook/react-vite";

import { CarouselProgress } from "./CarouselProgress";

const meta = {
  args: { active: 1, count: 4 },
  component: CarouselProgress,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Displays/Carousel Progress",
} satisfies Meta<typeof CarouselProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="grid gap-(--spacing-sm)">
      {([2, 3, 4, 5] as const).map((count) => (
        <div className="flex items-center gap-(--spacing-md)" key={count}>
          <span className="w-16 text-sm text-muted-foreground">{count} slides</span>
          <CarouselProgress active={1} count={count} />
        </div>
      ))}
    </div>
  ),
};

export const LastSlide: Story = { args: { active: 4, count: 4 } };
