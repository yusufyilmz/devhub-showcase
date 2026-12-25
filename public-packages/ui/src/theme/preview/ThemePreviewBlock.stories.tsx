import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { themeDemoProps } from "../__mocks__/theme.fixtures";
import { ThemePreviewBlock } from "./ThemePreviewBlock";

const meta = {
  args: themeDemoProps,
  component: ThemePreviewBlock,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Blocks/Theme Demo Block",
} satisfies Meta<typeof ThemePreviewBlock>;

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
      <ThemePreviewBlock {...args} />
      <ThemePreviewBlock {...args} accent={undefined} headingId="without-accent" note={undefined} />
    </div>
  ),
};
