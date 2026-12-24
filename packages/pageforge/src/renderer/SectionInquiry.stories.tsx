import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { SectionInquiry } from "./SectionInquiry";

const meta = {
  args: { recipient: "studio@example.test" },
  component: SectionInquiry,
  title: "PageForge/Preview/Section Inquiry",
} satisfies Meta<typeof SectionInquiry>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Preview: Story = {
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole("button")).toBeDisabled();
    await expect(canvasElement.querySelector("form")).toBeNull();
  },
};
export const InvalidAddress: Story = {
  ...Preview,
  args: { enabled: true, language: "tr-TR", recipient: "malformed" },
};
export const Visitor: Story = {
  args: { enabled: true },
  play: async ({ canvas, userEvent }) => {
    const [email, subject, message] = canvas.getAllByRole("textbox");
    if (!email || !subject || !message) throw new Error("Missing fields");
    await expect(email).toBeEnabled();
    await userEvent.type(email, "reader");
    await expect(email).toBeInvalid();
    await userEvent.type(email, "@example.test");
    await userEvent.type(subject, "Visit the workshop");
    await userEvent.type(message, "Is step-free access available?");
    await expect(email.closest("form")).toBeValid();
  },
};
