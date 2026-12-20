import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { TextField, type TextFieldProps } from "./index";

const meta = {
  args: {
    helperText: "Choose a unique project name.",
    label: "Project name",
    placeholder: "Enter a name",
  },
  component: TextField,
  decorators: [
    (Story, { parameters }) =>
      parameters.layout === "padded" ? (
        <Story />
      ) : (
        <div className="w-[310px]">
          <Story />
        </div>
      ),
  ],
  parameters: { globals: { brand: "default", theme: "platform" }, layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Forms/Text Field",
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<Extract<TextFieldProps, { textarea?: false }>>;

export const Default: Story = {};

export const FormDescription: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Project name" })).toHaveAccessibleDescription(
      "Visible on your public site. Choose a unique project name.",
    );
  },
  render: (args) => (
    <>
      <p id="project-visibility">Visible on your public site.</p>
      <TextField {...args} aria-describedby="project-visibility" />
    </>
  ),
};

export const Variants: Story = {
  decorators: [(Story) => <div className="grid w-[310px] gap-md">{Story()}</div>],
  render: (args) => (
    <>
      <TextField {...args} />
      <TextField {...args} defaultValue="Untitled project" />
      <TextField {...args} disabled />
    </>
  ),
};

export const Invalid: Story = {
  args: {
    defaultValue: "Untitled project",
    error: "Project name is already in use.",
  },
};

export const Required: Story = {
  args: { helperText: undefined, required: true },
};

export const Interaction: Story = {
  args: { error: undefined, onChange: fn() },
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole("textbox", { name: "Project name" });
    await userEvent.click(field);
    await expect(field).toHaveFocus();
    await userEvent.type(field, "DevHub");
    await expect(args.onChange).toHaveBeenCalled();
    await expect(field).toHaveAttribute("aria-describedby");
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="w-full">
      <VariantGallery
        variants={[
          ["With helper text", <TextField key="With helper text" {...args} />],
          ["Filled", <TextField key="Filled" {...args} defaultValue="DevHub" />],
          ["Required", <TextField key="Required" {...args} helperText={undefined} required />],
          [
            "Invalid",
            <TextField
              key="Invalid"
              {...args}
              defaultValue="Untitled project"
              error="Project name is already in use."
            />,
          ],
          ["Disabled", <TextField key="Disabled" {...args} disabled />],
          [
            "Comfortable density",
            <TextField key="Comfortable density" {...args} density="comfortable" />,
          ],
          ["Portfolio size", <TextField key="Portfolio size" {...args} size="lg" />],
        ]}
      />
    </div>
  ),
};
