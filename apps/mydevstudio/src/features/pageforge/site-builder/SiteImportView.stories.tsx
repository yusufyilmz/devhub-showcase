import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { SiteImportView } from "./SiteImportView";

const meta = {
  args: { apply: async () => {}, review: async () => ({ error: "Choose a site file." }) },
  component: SiteImportView,
  title: "PageForge/Site Builder/Site Import View",
} satisfies Meta<typeof SiteImportView>;
export default meta;
export const ImportLimits: StoryObj<typeof meta> = {
  args: { error: "capacity" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/3.9 MB for site files/)).toBeVisible();
    await expect(canvas.getByRole("alert")).toHaveTextContent("collection limit");
  },
};
