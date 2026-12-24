import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { Button } from "../../actions/button";
import { useNotification } from "../../feedback/toast";
import { AppearanceOptions } from "../../theme/appearance";
import { createThemeStore } from "../../theme/provider";
import { PageProviders } from "./PageProviders";

// A separate key keeps the preview's own theme untouched.
const store = createThemeStore({ storageKey: "storybook:page-providers", version: 1 });

function SaveButton() {
  const { showSuccess } = useNotification();
  return (
    <Button onClick={() => showSuccess("Changes saved")} type="button" variant="outline">
      Save
    </Button>
  );
}

const meta = {
  args: { accent: "cyan", children: <SaveButton />, defaultMode: "light", store },
  component: PageProviders,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
} satisfies Meta<typeof PageProviders>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Notification: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(canvas.getByText("Changes saved")).toBeVisible());
  },
};

export const TranslatedAppearance: Story = {
  args: {
    appearanceLabels: {
      locale: "tr",
      search: "Görünümde ara",
      searchPlaceholder: "Ayarlarda ara…",
    },
    children: <AppearanceOptions />,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByPlaceholderText("Ayarlarda ara…")).toBeVisible();
  },
};
