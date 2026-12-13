import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { Button } from "../../actions/button";
import { FileUpload } from "./FileUpload";

const meta = {
  args: {
    accept: ".pdf,.docx,.txt",
    helperText: "PDF, DOCX or UTF-8 text, up to 3 MB.",
    label: "Your CV file",
    name: "cv",
  },
  component: FileUpload,
  decorators: [
    (Story) => (
      <div className="w-full max-w-[320px]">
        <Story />
      </div>
    ),
  ],
  title: "UI Old/Forms/File Upload",
} satisfies Meta<typeof FileUpload>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const NativeForm: Story = {
  play: async ({ canvas, canvasElement }) => {
    const input = canvasElement.querySelector<HTMLInputElement>("input[type=file]");
    if (!input) throw new Error("Missing file input");
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Choose file Your CV file" })).toHaveFocus();
    await userEvent.upload(
      input,
      new File(["Fictional portfolio"], "portfolio.txt", { type: "text/plain" }),
    );
    await expect(canvas.getByText("portfolio.txt")).toBeVisible();
    if (!input.form) throw new Error("Missing form");
    await expect(new FormData(input.form).get("cv")).toBeInstanceOf(File);
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(canvas.getByText("No file selected")).toBeVisible();
    await expect(input.files).toHaveLength(0);
  },
  render: (args) => (
    <form className="grid justify-items-start gap-md" onSubmit={(event) => event.preventDefault()}>
      <FileUpload {...args} />
      <Button type="reset" variant="outline">
        Reset
      </Button>
    </form>
  ),
};

export const Selected: Story = {
  args: { filename: "international-portfolio-and-credentials-2026.pdf" },
};

export const Invalid: Story = { args: { error: "Choose a PDF, DOCX or text file under 3 MB." } };
export const Disabled: Story = { args: { disabled: true } };
