import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Skeleton } from "./Skeleton";

const meta = {
  args: { shape: "line" },
  argTypes: {
    shape: { control: "select", options: ["line", "block", "circle"] },
  },
  component: Skeleton,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Feedback/Skeleton",
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Shapes: Story = {
  render: () => (
    <div className="flex flex-col gap-sm">
      <Skeleton shape="line" />
      <Skeleton shape="block" />
      <Skeleton shape="circle" />
    </div>
  ),
};

export const WithoutAnimation: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("Loading project details");
    const placeholder = canvas.getByTestId("project-placeholder");
    await expect(placeholder).toHaveAttribute("aria-hidden", "true");
    await expect(getComputedStyle(placeholder).animationDuration).toBe("0s");
    await expect(getComputedStyle(placeholder).opacity).toBe("1");
  },
  render: () => (
    <div className="flex flex-col gap-s" data-animation="none">
      <p className="text-sm" role="status">
        Loading project details
      </p>
      <Skeleton data-testid="project-placeholder" shape="block" />
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ["Line", <Skeleton key="Line" shape="line" />],
        ["Block", <Skeleton key="Block" shape="block" />],
        ["Circle", <Skeleton key="Circle" shape="circle" />],
      ]}
    />
  ),
};
