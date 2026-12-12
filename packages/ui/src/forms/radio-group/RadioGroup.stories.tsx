import { useId } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { RadioButton } from "../radio-button";
import { RadioGroup } from "./index";

const meta = {
  args: { "aria-label": "Visibility", defaultValue: "public" },
  component: RadioGroup,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Forms/Radio Group",
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { disabled: false, label: "Public", value: "public" },
  { disabled: false, label: "Unlisted", value: "unlisted" },
  { disabled: true, label: "Password protected", value: "password" },
];

function Options() {
  return options.map((option) => <RadioButton key={option.value} {...option} />);
}

export const Default: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <Options />
    </RadioGroup>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: Default.render,
};

export const Invalid: Story = {
  render: (args) => (
    <RadioGroup {...args} aria-invalid defaultValue={undefined} required>
      <Options />
    </RadioGroup>
  ),
};

export const Interaction: Story = {
  play: async ({ canvas }) => {
    const group = canvas.getByRole("radiogroup", { name: "Visibility" });
    await expect(group).toBeInTheDocument();
    const publicOption = canvas.getByRole("radio", { name: "Public" });
    await expect(publicOption).toBeChecked();
    await userEvent.tab();
    await expect(publicOption).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    const unlisted = canvas.getByRole("radio", { name: "Unlisted" });
    await expect(unlisted).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(unlisted).toBeChecked();
    await expect(canvas.getByRole("radio", { name: "Password protected" })).toBeDisabled();
  },
  render: Default.render,
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        [
          "Selected with an unavailable option",
          <RadioGroupExample
            defaultValue="public"
            key="Selected with an unavailable option"
            label="Portfolio visibility"
          />,
        ],
        [
          "Disabled",
          <RadioGroupExample
            defaultValue="public"
            disabled
            key="Disabled"
            label="Archived portfolio visibility"
          />,
        ],
        [
          "Invalid",
          <RadioGroupExample invalid key="Invalid" label="Required portfolio visibility" />,
        ],
        [
          "Horizontal",
          <RadioGroupExample
            defaultValue="unlisted"
            key="Horizontal"
            label="Share link visibility"
            orientation="horizontal"
          />,
        ],
      ]}
    />
  ),
};

function RadioGroupExample({
  defaultValue,
  disabled,
  invalid,
  label,
  orientation = "vertical",
}: {
  defaultValue?: string;
  disabled?: boolean;
  invalid?: boolean;
  label: string;
  orientation?: "vertical" | "horizontal";
}) {
  const id = useId();
  return (
    <RadioGroup
      aria-invalid={invalid || undefined}
      aria-label={label}
      className={orientation === "horizontal" ? "flex flex-wrap" : undefined}
      defaultValue={defaultValue}
      disabled={disabled}
      name={id}
      orientation={orientation}
      required={invalid}
    >
      <Options />
    </RadioGroup>
  );
}
