import { useId, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { RadioGroup } from "./index";
import { RadioButton } from "./RadioButton";

const radioGroupStory = {
  args: { "aria-label": "Visibility", defaultValue: "public" },
} satisfies Meta<typeof RadioGroup>;

const meta = {
  component: RadioGroup,
  parameters: { globals: { brand: "platform" }, layout: "centered" },
  subcomponents: { RadioButton },
  tags: ["autodocs"],
  title: "UI/Forms/Radio Group",
} satisfies Meta<typeof RadioGroup>;

export default meta;

type RadioGroupStory = StoryObj<typeof radioGroupStory & { component: typeof RadioGroup }>;

const options = [
  { disabled: false, label: "Public", value: "public" },
  { disabled: false, label: "Unlisted", value: "unlisted" },
  { disabled: true, label: "Password protected", value: "password" },
];

function Options() {
  return options.map((option) => <RadioButton key={option.value} {...option} />);
}

export const Default: RadioGroupStory = {
  ...radioGroupStory,
  render: (args) => (
    <RadioGroup {...args}>
      <Options />
    </RadioGroup>
  ),
};

export const Disabled: RadioGroupStory = {
  ...radioGroupStory,
  args: { ...radioGroupStory.args, disabled: true },
  render: Default.render,
};

export const Invalid: RadioGroupStory = {
  ...radioGroupStory,
  render: (args) => (
    <RadioGroup {...args} aria-invalid defaultValue={undefined} required>
      <Options />
    </RadioGroup>
  ),
};

export const Interaction: RadioGroupStory = {
  ...radioGroupStory,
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

export const AllVariants: RadioGroupStory = {
  ...radioGroupStory,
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

const radioButtonStory = {
  args: { label: "Public", name: "visibility", value: "public" },
  render: (args) => <RadioButton {...args} />,
} satisfies Meta<typeof RadioButton>;

type RadioButtonStory = StoryObj<typeof radioButtonStory & { component: typeof RadioButton }>;

export const RadioButtonDefault: RadioButtonStory = {
  ...radioButtonStory,
};

function Group({ disabledOption = false }: { disabledOption?: boolean }) {
  const [selected, setSelected] = useState("public");
  const name = useId();
  return (
    <fieldset className="grid justify-items-start gap-(--spacing-sm)">
      <legend className="mb-(--spacing-s) text-sm font-medium">Portfolio visibility</legend>
      {[
        { label: "Public", value: "public" },
        { label: "Unlisted", value: "unlisted" },
      ].map((option) => (
        <RadioButton
          isChecked={selected === option.value}
          key={option.value}
          label={option.label}
          name={name}
          onToggle={() => setSelected(option.value)}
          value={option.value}
        />
      ))}
      <RadioButton
        disabled={disabledOption}
        label="Password protected"
        name={name}
        value="password"
      />
    </fieldset>
  );
}

export const RadioButtonVariants: RadioButtonStory = {
  ...radioButtonStory,
  render: () => <Group />,
};

export const RadioButtonDisabled: RadioButtonStory = {
  ...radioButtonStory,
  args: { ...radioButtonStory.args, disabled: true },
};

export const RadioButtonInteraction: RadioButtonStory = {
  ...radioButtonStory,
  play: async ({ canvas, userEvent }) => {
    const publicOption = canvas.getByRole("radio", { name: "Public" });
    await userEvent.click(publicOption);
    await expect(publicOption).toBeChecked();
    const unlisted = canvas.getByRole("radio", { name: "Unlisted" });
    await userEvent.keyboard("{ArrowDown}");
    await expect(unlisted).toBeChecked();
    await expect(publicOption).not.toBeChecked();
  },
  render: () => <Group disabledOption />,
};

export const RadioButtonAllVariants: RadioButtonStory = {
  ...radioButtonStory,
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        [
          "Unselected",
          <RadioButton
            key="Unselected"
            label="Unlisted"
            name="gallery-unselected"
            value="unlisted"
          />,
        ],
        [
          "Selected",
          <RadioButton
            defaultChecked
            key="Selected"
            label="Public"
            name="gallery-selected"
            value="public"
          />,
        ],
        [
          "Disabled",
          <RadioButton
            disabled
            key="Disabled"
            label="Password protected"
            name="gallery-disabled"
            value="password"
          />,
        ],
        ["Controlled group", <Group disabledOption key="Controlled group" />],
      ]}
    />
  ),
};
