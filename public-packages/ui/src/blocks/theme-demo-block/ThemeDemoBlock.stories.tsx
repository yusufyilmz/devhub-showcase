import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { themeDemoProps } from "./fixtures";
import { ThemeDemoBlock } from "./ThemeDemoBlock";

const meta = {
  args: themeDemoProps,
  component: ThemeDemoBlock,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Blocks/Theme Demo Block",
} satisfies Meta<typeof ThemeDemoBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "magenta" }));
    await expect(canvasElement.querySelector('[data-preview-accent="magenta"]')).not.toBeNull();
  },
};

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-xl">
      <ThemeDemoBlock {...args} />
      <ThemeDemoBlock {...args} accent={undefined} headingId="without-accent" note={undefined} />
    </div>
  ),
};
