import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { FileUpload } from "./index";

const meta = {
  args: {
    helperText: "PDF, DOCX or UTF-8 text, up to 3 MB.",
    label: "Your CV file",
    name: "cv",
  },
  component: FileUpload,
  parameters: { globals: { brand: "default", theme: "platform" }, layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Forms/File Upload",
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  render: (args) => (
    <div className="w-80">
      <FileUpload {...args} />
    </div>
  ),
};

export const Selected: Story = {
  args: { filename: "resume-2026.pdf" },
  render: (args) => (
    <div className="w-80">
      <FileUpload {...args} />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <div className="w-80">
      <FileUpload {...args} />
    </div>
  ),
};

export const Invalid: Story = {
  args: { error: "Choose a PDF, DOCX or text file.", helperText: undefined },
  render: (args) => (
    <div className="w-80">
      <FileUpload {...args} />
    </div>
  ),
};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: /Your CV file/ });
    await userEvent.tab();
    await expect(button).toHaveFocus();
  },
  render: (args) => (
    <div className="w-80">
      <FileUpload {...args} />
    </div>
  ),
};

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={[
        ["Empty", <FileUpload key="Empty" {...args} name="gallery-cv" />],
        [
          "File selected",
          <FileUpload
            key="File selected"
            {...args}
            filename="resume-2026.pdf"
            name="gallery-selected-cv"
          />,
        ],
        [
          "Invalid",
          <FileUpload
            key="Invalid"
            {...args}
            error="Choose a PDF, DOCX or text file."
            name="gallery-invalid-cv"
          />,
        ],
        [
          "Disabled",
          <FileUpload
            key="Disabled"
            {...args}
            className="[&>div]:opacity-100"
            disabled
            name="gallery-disabled-cv"
          />,
        ],
      ]}
    />
  ),
};
