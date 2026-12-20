import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { profile } from "@internal/types";

import { PublicationControls } from "./PublicationControls";

const meta = {
  component: PublicationControls,
  title: "PageForge/Portfolio/Publication/Publication Controls",
} satisfies Meta<typeof PublicationControls>;
export default meta;
export const SavedDraft = {
  args: {
    change: async () => {},
    dirty: false,
    disabled: false,
    load: async () => ({
      currentRevision: 3,
      published: { revision: 1, updated_at: "2026-11-03", username: "example-owner" },
    }),
    onChanged: () => {},
    profile,
    revision: 3,
  },
} satisfies StoryObj<typeof meta>;

export const SeparateEditor: StoryObj<typeof meta> = {
  args: {
    ...SavedDraft.args,
    change: fn(),
    publicOrigin: "https://studio.example.test",
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      await canvas.findByRole("link", { name: /open published portfolio/i }),
    ).toHaveAttribute("href", "https://studio.example.test/example-owner");
    await userEvent.click(canvas.getByRole("button", { name: "Review publication" }));
    await expect(canvas.getByText("Review public CV snapshot changes")).toBeVisible();
    await expect(args.change).not.toHaveBeenCalled();
  },
};
