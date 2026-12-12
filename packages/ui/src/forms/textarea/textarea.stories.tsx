import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Textarea } from "./index";

const meta = {
  args: { "aria-label": "Description", placeholder: "Add a short description" },
  component: Textarea,
  parameters: { globals: { brand: "platform" }, layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Forms/Textarea",
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div className="w-[310px]">
        <Story />
      </div>
    ),
  ],
};

export const Variants: Story = {
  render: (args) => (
    <div className="grid w-[310px] gap-(--spacing-s)">
      <Textarea {...args} />
      <Textarea {...args} defaultValue="Add a short description" />
      <Textarea {...args} aria-invalid defaultValue="Too short" />
      <Textarea {...args} disabled />
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="grid w-[310px] gap-(--spacing-s)">
      <Textarea {...args} />
      <Textarea {...args} size="portfolio" />
    </div>
  ),
};

export const Interaction: Story = {
  args: { onChange: fn() },
  decorators: [
    (Story) => (
      <div className="w-[310px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ args, canvas }) => {
    const field = canvas.getByRole("textbox", { name: "Description" });
    await userEvent.click(field);
    await expect(field).toHaveFocus();
    await userEvent.type(field, "Short summary");
    await expect(args.onChange).toHaveBeenCalled();
  },
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ["Default", <Textarea key="Default" {...meta.args} />],
        [
          "Filled",
          <Textarea
            aria-label="Project description"
            defaultValue="A portfolio for independent designers."
            key="Filled"
          />,
        ],
        [
          "Invalid",
          <Textarea
            aria-invalid
            aria-label="Description with an error"
            defaultValue="Too short"
            key="Invalid"
          />,
        ],
        [
          "Disabled",
          <Textarea
            aria-label="Archived project description"
            disabled
            key="Disabled"
            placeholder="Archived description"
          />,
        ],
        [
          "Portfolio size",
          <Textarea
            aria-label="Portfolio introduction"
            key="Portfolio size"
            placeholder="Introduce yourself"
            size="portfolio"
          />,
        ],
      ]}
    />
  ),
};
