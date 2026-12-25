import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { demoProps } from "../../__mocks__/portfolio.fixtures";
import { PortfolioPreview } from "./PortfolioPreview";

const meta = {
  args: demoProps,
  component: PortfolioPreview,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Displays/Portfolio Demo",
} satisfies Meta<typeof PortfolioPreview>;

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
      <PortfolioPreview {...args} anchorId="with-controls" />
      <PortfolioPreview {...args} anchorId="cv-first" controls={false} defaultView="CV" />
    </div>
  ),
};
