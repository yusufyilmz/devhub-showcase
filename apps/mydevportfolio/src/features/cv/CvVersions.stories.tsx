import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { type CvLibrary, CvLibraryProvider } from "@internal/runtime/studio";
import { createCvVariant, createEmptyProfile } from "@internal/types";

import { CvVersions } from "./CvVersions";

const profile = createEmptyProfile({
  email: "alex@example.test",
  user_metadata: { full_name: "Alex Demo" },
});
const snapshot = { id: "alex-demo", profile, revision: 3, updatedAt: "2026-01-01" };
const library: CvLibrary = {
  load: async () => ({ ok: true, revision: 0, variants: [] }),
  save: async (input) => ({ ...input, ok: true, revision: input.revision + 1 }),
};
const meta = {
  args: { snapshot },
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
  render: (args) => (
    <CvLibraryProvider library={library}>
      <CvVersions {...args} />
    </CvLibraryProvider>
  ),
};
const existing: CvLibrary = {
  ...library,
  load: async () => ({
    ok: true,
    revision: 1,
    variants: [createCvVariant(profile, 3, "Product designer")],
  }),
};
export const Saved: Story = {
  render: (args) => (
    <CvLibraryProvider library={existing}>
      <CvVersions {...args} />
    </CvLibraryProvider>
  ),
};
const unavailable: CvLibrary = {
  ...library,
  load: async () => ({ error: "Storage unavailable", ok: false }),
};
export const LoadError: Story = {
  render: (args) => (
    <CvLibraryProvider library={unavailable}>
      <CvVersions {...args} />
    </CvLibraryProvider>
  ),
};
