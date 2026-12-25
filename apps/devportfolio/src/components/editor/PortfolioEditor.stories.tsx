import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { createEmptyProfile } from "@internal/types";

import { PortfolioEditor } from "./PortfolioEditor";

const profile = {
  ...createEmptyProfile({ email: "alex@example.test" }),
  location: "Barcelona",
  name: "Alex Morgan",
  summary: "I make scheduling tools that help independent studios work together.",
  templateChosen: true,
  title: "Product designer",
};
const meta = {
  args: {
    initial: { id: "draft-1", profile, revision: 2, updatedAt: "", username: "alex-demo" },
    lang: "en",
    ownerId: "owner-1",
    publicOrigin: "https://studio.example.test",
    saveAction: fn().mockResolvedValue({
      code: "stale",
      error: "A newer revision exists.",
      ok: false,
    }),
    tools: {
      history: () => <p>Two saved revisions</p>,
      pdf: () => <p>Private PDF</p>,
      publish: () => <p>Review your saved version</p>,
    },
  },
  component: PortfolioEditor,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PortfolioEditor>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Preview: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Preview" }));
    await userEvent.click(canvas.getByRole("button", { name: "CV" }));
    await expect(canvas.getByText(/CV content preview/)).toBeVisible();
  },
};
export const Conflict: Story = {
  args: { ownerId: "other-owner" },
  play: async ({ canvas, userEvent, args }) => {
    const save = canvas.getByRole("button", { name: "Save changes" });
    await expect(save).toBeDisabled();
    await userEvent.type(canvas.getByLabelText(/Professional title/), " and writer");
    await userEvent.click(save);
    await expect(args.saveAction).toHaveBeenCalledTimes(1);
    await expect(await canvas.findByText("A newer revision exists.")).toBeVisible();
    await expect(save).toBeDisabled();
  },
};
