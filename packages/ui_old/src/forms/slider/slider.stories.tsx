import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { Slider } from "./slider";

const meta = { component: Slider, title: "UI Old/Forms/Slider" } satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ApprovedStates: Story = {
  args: { "aria-label": "Volume" },
  play: async ({ canvas }) => {
    const slider = canvas.getByRole("slider", { name: /^Volume$/ });
    slider.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(slider).toHaveAttribute("aria-valuenow", "51");
    const lower = canvas.getByRole("slider", { name: /^Minimum$/ });
    lower.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(lower).toHaveAttribute("aria-valuenow", "26");
  },
  render: (args) => (
    <div className="grid w-full max-w-[260px] gap-8">
      <Slider {...args} defaultValue={[50]} />
      <Slider aria-label="Price range" defaultValue={[25, 75]} />
      <Slider aria-label="Unavailable volume" defaultValue={[50]} disabled />
      <Slider
        aria-label="Vertical volume"
        className="h-44"
        defaultValue={[50]}
        orientation="vertical"
      />
    </div>
  ),
};
