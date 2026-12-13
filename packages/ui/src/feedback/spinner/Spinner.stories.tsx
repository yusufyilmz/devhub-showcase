import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Spinner } from "./Spinner";

const meta = {
  args: { label: "Loading projects" },
  component: Spinner,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas }) => {
    const spinner = canvas.getByRole("status", { name: args.label });
    await expect(spinner).toBeVisible();
    const style = getComputedStyle(spinner);
    await expect(style.borderRightColor).toBe(style.color);
  },
};

export const ReducedMotion: Story = {
  name: "Animation off",
  play: async ({ args, canvas }) => {
    const spinner = canvas.getByRole("status", { name: args.label });
    await expect(spinner).toBeVisible();
    await expect(getComputedStyle(spinner).animationDuration).toBe("0s");
  },
  render: (args) => (
    <div data-animation="none">
      <Spinner {...args} />
    </div>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Default", <Spinner key="Default" label="Loading projects" />],
        [
          "Animation off",
          <div data-animation="none" key="Animation off">
            <Spinner label="Loading projects with reduced motion" />
          </div>,
        ],
      ]}
    />
  ),
};
