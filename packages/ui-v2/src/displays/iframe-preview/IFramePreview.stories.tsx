import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { IFramePreview } from "./IFramePreview";

const meta = {
  args: { url: "https://example.com" },
  component: IFramePreview,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-2xl">
      <IFramePreview {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI v2/Displays/IFramePreview",
} satisfies Meta<typeof IFramePreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ZoomedOut: Story = { args: { scale: 0.5 } };

export const Interaction: Story = {
  play: async ({ canvas, userEvent }) => {
    const zoom = canvas.getByRole("combobox");
    await userEvent.selectOptions(zoom, "0.5");
    await expect(zoom).toHaveValue("0.5");
  },
};

export const Invalid: Story = {
  args: { url: "javascript:alert(1)" },
};
