import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import type { CvLibraryActions } from "@internal/pageforge/portfolio/cv-versions";
import { createCvVariant, createEmptyProfile } from "@internal/types";

import { CvVersions } from "./CvVersions";

const profile = createEmptyProfile({
  email: "alex@example.test",
  user_metadata: { full_name: "Alex Demo" },
});
const snapshot = { id: "alex-demo", profile, revision: 3, updatedAt: "2026-01-01" };
const library: CvLibraryActions = {
  load: async () => ({ ok: true, revision: 0, variants: [] }),
  save: async (input) => ({ ...input, ok: true, revision: input.revision + 1 }),
};
const meta = {
  args: { library, snapshot },
  component: CvVersions,
} satisfies Meta<typeof CvVersions>;
export default meta;
type Story = StoryObj<typeof meta>;

export const CreateAndDownload: Story = {
  play: async ({ canvas, userEvent }) => {
    const create = canvas.getByRole("button", { name: "Create fresh version from profile" });
    await waitFor(() => expect(create).toBeEnabled());
    await userEvent.click(create);
    await userEvent.click(canvas.getByRole("button", { name: "Save CV versions" }));
    await expect(
      await canvas.findByRole("link", { name: "Download saved version" }),
    ).toHaveAttribute("href", expect.stringMatching(/^\/api\/cv-variants\/.+\/pdf$/));
  },
};
const existing: CvLibraryActions = {
  ...library,
  load: async () => ({
    ok: true,
    revision: 1,
    variants: [createCvVariant(profile, 3, "Product designer")],
  }),
};
export const Saved: Story = {
  args: { library: existing },
};
const unavailable: CvLibraryActions = {
  ...library,
  load: async () => ({ error: "Storage unavailable", ok: false }),
};
export const LoadError: Story = {
  args: { library: unavailable },
};
