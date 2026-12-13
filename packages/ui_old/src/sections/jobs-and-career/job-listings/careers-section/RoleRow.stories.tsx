import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { RoleRow } from "./RoleRow";

const meta = {
  args: {
    body: "Help prototype and test tools for public libraries.",
    meta: "Remote · Full time",
    title: "Product designer",
  },
  component: RoleRow,
  id: "ui-old-sections-jobs-career-role-row",
  title: "UI Old/Sections/Jobs And Career/Job Listings/Careers Section/Role Row",
} satisfies Meta<typeof RoleRow>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Closed: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Product designer"));
    await expect(
      canvas.getByText("Help prototype and test tools for public libraries."),
    ).toBeVisible();
  },
};
export const Open: Story = { args: { open: true } };
