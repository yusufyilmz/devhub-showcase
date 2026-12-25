import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { profile } from "@internal/types";

import { GoogleImportEditor } from "./GoogleImportEditor";

const meta = {
  args: { managed: true, onChange: fn(), profile },
  component: GoogleImportEditor,
} satisfies Meta<typeof GoogleImportEditor>;

export default meta;
export const ManagedProfile: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/available in your own portfolio workspace/)).toBeVisible();
    await expect(canvas.queryByRole("checkbox")).not.toBeInTheDocument();
  },
};
