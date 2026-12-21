import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { CvDownloads } from "./CvDownloads";

const meta = {
  args: { dirty: false, lang: "en", snapshot: { id: "profile-1", revision: 3 } },
  component: CvDownloads,
} satisfies Meta<typeof CvDownloads>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Saved: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Download private PDF" })).toHaveAttribute(
      "href",
      "/api/cv?profileId=profile-1&revision=3",
    );
  },
};

export const Unsaved: Story = {
  args: { dirty: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent(/Save your changes/);
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
  },
};

export const Turkish: Story = { args: { lang: "tr" } };
