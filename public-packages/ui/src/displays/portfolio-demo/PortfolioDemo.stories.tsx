import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { demoProps } from "./fixtures";
import { PortfolioDemo } from "./PortfolioDemo";

const meta = {
  args: demoProps,
  component: PortfolioDemo,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Displays/Portfolio Demo",
} satisfies Meta<typeof PortfolioDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Preview your CV/ }));
    await expect(canvas.getByRole("tab", { name: "CV" })).toHaveAttribute("aria-selected", "true");
  },
};

export const CvFirst: Story = { args: { defaultView: "CV" } };

export const WithoutControls: Story = { args: { controls: false } };

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-xl">
      <PortfolioDemo {...args} anchorId="with-controls" />
      <PortfolioDemo {...args} anchorId="cv-first" controls={false} defaultView="CV" />
    </div>
  ),
};
