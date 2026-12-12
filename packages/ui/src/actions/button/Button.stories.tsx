import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";
import { expect, fn, userEvent, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Button } from "./Button";

const compactSizes = ["xs", "sm", "default", "lg"] as const;
const compactIconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const;
const compactVariants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] as const;

const meta = {
  args: { children: "Save changes", onClick: fn() },
  argTypes: {
    size: {
      control: "select",
      options: ["default", "lg", "sm", "xs", "icon", "icon-lg", "icon-sm", "icon-xs"],
    },
    variant: {
      control: "select",
      options: compactVariants,
    },
  },
  component: Button,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Actions/Button",
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: "Button" } };

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {compactVariants.map((variant) => (
        <Button key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">xs</Button>
      <Button size="sm">sm</Button>
      <Button size="default">default</Button>
      <Button size="lg">lg</Button>
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true } };

export const Loading: Story = {
  args: { loading: true, loadingLabel: "Saving changes" },
};

export const IconControl: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab();
    const button = canvas.getByRole("button", { name: "Add project" });
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
  render: ({ onClick }) => (
    <Button aria-label="Add project" onClick={onClick} presentation="icon" variant="outline">
      <Plus aria-hidden="true" />
    </Button>
  ),
};

export const Expressive: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Create project" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
  render: ({ onClick }) => (
    <Button
      appearance="glass"
      effect="spotlight"
      motion="lift"
      onClick={onClick}
      presentation="expressive"
      startIcon={<Plus aria-hidden="true" />}
      variant="subtle"
    >
      Create project
    </Button>
  ),
};

export const Keyboard: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Save changes" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ...compactVariants.map(
          (variant) =>
            [
              `Variant · ${variant}`,
              <Button key={`Variant · ${variant}`} variant={variant}>
                Save changes
              </Button>,
            ] as const,
        ),
        ...compactSizes.map(
          (size) =>
            [
              `Size · ${size}`,
              <Button key={`Size · ${size}`} size={size}>
                Save changes
              </Button>,
            ] as const,
        ),
        ...compactIconSizes.map(
          (size) =>
            [
              `Size · ${size}`,
              <Button aria-label={`Add project (${size})`} key={`Size · ${size}`} size={size}>
                <Plus aria-hidden="true" />
              </Button>,
            ] as const,
        ),
        [
          "Disabled",
          <Button disabled key="Disabled">
            Save changes
          </Button>,
        ],
        [
          "Loading",
          <Button key="Loading" loading loadingLabel="Saving changes">
            Save changes
          </Button>,
        ],
        [
          "Start icon",
          <Button key="Start icon" startIcon={<Plus aria-hidden="true" />}>
            Add project
          </Button>,
        ],
        [
          "Unstyled",
          <Button key="Unstyled" unstyled>
            Save changes
          </Button>,
        ],
      ]}
    />
  ),
};
