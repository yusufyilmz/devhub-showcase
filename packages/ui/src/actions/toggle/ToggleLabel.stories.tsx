import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Toggle } from "./Toggle";

const meta = {
  args: { children: "Weekly", presentation: "label" },
  component: Toggle,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Actions/Toggle/Toggle Label",
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = { args: { pressed: true } };

export const Disabled: Story = { args: { disabled: true } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        [
          "Default",
          <Toggle key="Default" presentation="label">
            Weekly
          </Toggle>,
        ],
        [
          "Selected",
          <Toggle defaultPressed key="Selected" presentation="label">
            Monthly
          </Toggle>,
        ],
        [
          "Disabled",
          <Toggle disabled key="Disabled" presentation="label">
            Yearly
          </Toggle>,
        ],
      ]}
    />
  ),
};
