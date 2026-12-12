import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Button } from "./Button";

const iconSizes = ["xs", "sm", "default", "lg"] as const;
const iconVariants = ["default", "outline", "ghost"] as const;

const meta = {
  args: {
    "aria-label": "Add project",
    children: <Plus aria-hidden="true" />,
    presentation: "icon",
  },
  argTypes: {
    size: { control: "select", options: iconSizes },
    variant: { control: "select", options: iconVariants },
  },
  component: Button,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Actions/Button/Button Icon",
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      {iconVariants.map((variant) => (
        <Button aria-label={`Add (${variant})`} key={variant} presentation="icon" variant={variant}>
          <Plus aria-hidden="true" />
        </Button>
      ))}
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ...iconVariants.map(
          (variant) =>
            [
              `Variant · ${variant}`,
              <Button {...meta.args} key={`Variant · ${variant}`} variant={variant} />,
            ] as const,
        ),
        ...iconSizes.map(
          (size) =>
            [
              `Size · ${size}`,
              <Button {...meta.args} key={`Size · ${size}`} size={size} />,
            ] as const,
        ),
        ["Disabled", <Button {...meta.args} disabled key="Disabled" />],
        ["Loading", <Button {...meta.args} key="Loading" loading loadingLabel="Adding project" />],
        ["Unstyled", <Button {...meta.args} key="Unstyled" unstyled />],
      ]}
    />
  ),
};
