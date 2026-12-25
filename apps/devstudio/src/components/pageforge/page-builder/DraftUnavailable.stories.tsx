import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { pagePath, sitesPath } from "@/lib/pageforge/routes";

import { DraftUnavailable } from "./DraftUnavailable";

const meta = {
  args: {
    locale: "en",
    retry: pagePath("10000000-0000-4000-8000-000000000001", "10000000-0000-4000-8000-000000000002"),
  },
  component: DraftUnavailable,
  id: "studio-pageforge-draft-unavailable",
  parameters: { layout: "fullscreen" },
  title: "PageForge/Page Builder/Draft Unavailable",
} satisfies Meta<typeof DraftUnavailable>;
export default meta;
type Story = StoryObj<typeof meta>;

export const UnsupportedVersion: Story = {
  play: async ({ canvas, args }) => {
    await expect(canvas.getByRole("link", { name: "Try again" })).toHaveAttribute(
      "href",
      args.retry,
    );
    await expect(canvas.getByRole("link", { name: "All sites" })).toHaveAttribute(
      "href",
      sitesPath,
    );
    await expect(canvas.queryByRole("textbox")).toBeNull();
  },
};
export const Turkish: Story = {
  args: { locale: "tr" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Studio bu taslağı açamıyor" })).toBeVisible();
  },
};
