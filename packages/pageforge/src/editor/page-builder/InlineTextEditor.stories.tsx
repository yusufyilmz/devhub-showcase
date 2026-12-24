import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import { InlineTextEditor } from "./InlineTextEditor";

const meta = {
  args: {
    anchor: { height: 28, left: 40, top: 40, width: 200 },
    apply: fn(),
    close: fn(),
    field: {
      command: (title: string) => ({ fields: { header: { title } }, type: "set" }),
      label: "Heading",
      max: 120,
      required: true,
      value: "Private dining",
    },
  },
  component: InlineTextEditor,
} satisfies Meta<typeof InlineTextEditor>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ChangesText: Story = {
  play: async ({ args, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    const input = await body.findByRole("textbox", { name: "Heading" });
    await userEvent.clear(input);
    await userEvent.type(input, "Chef's table{Enter}");
    await expect(args.apply).toHaveBeenCalledWith("Chef's table");
  },
};

export const EmptyRequiredText: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.clear(await body.findByRole("textbox", { name: "Heading" }));
    await waitFor(() => expect(body.getByRole("alert")).toBeVisible());
    await expect(body.getByRole("button", { name: "Apply" })).toBeDisabled();
  },
};

export const MultilineText: Story = {
  args: {
    field: {
      command: (description) => ({ fields: { header: { description } }, type: "set" }),
      label: "Description",
      max: 3000,
      multiline: true,
      value: "Seasonal plates for up to twelve guests.\nBook a week ahead.",
    },
  },
};
