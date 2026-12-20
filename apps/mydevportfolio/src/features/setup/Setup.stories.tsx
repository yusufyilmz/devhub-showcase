import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { createEmptyProfile } from "@internal/types";

import { Setup } from "./Setup";

const meta = {
  args: {
    initial: {
      id: "draft-2",
      profile: createEmptyProfile({ email: "alex@example.test" }),
      revision: 1,
      updatedAt: "",
      username: "",
    },
    lang: "en",
    ownerId: "new-owner",
    saveAction: fn().mockResolvedValue({
      code: "username",
      error: "This username is already in use.",
      ok: false,
    }),
  },
  component: Setup,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Setup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Turkish: Story = {
  args: { lang: "tr", layout: "designer", ownerId: "turkish-owner" },
};
export const UsernameTaken: Story = {
  args: { ownerId: "retry-owner" },
  play: async ({ canvas, userEvent, args }) => {
    const save = canvas.getByRole("button", { name: "Save private draft" });
    await expect(save).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Designer" }));
    await userEvent.type(canvas.getByLabelText("Full name"), "Alex Morgan");
    await userEvent.type(canvas.getByLabelText("Professional title"), "Product designer");
    await userEvent.type(canvas.getByLabelText("Username"), "alex-demo");
    await userEvent.click(save);
    await expect(args.saveAction).toHaveBeenCalledTimes(1);
    await expect(await canvas.findByRole("alert")).toBeVisible();
    await expect(save).toBeEnabled();
  },
};
