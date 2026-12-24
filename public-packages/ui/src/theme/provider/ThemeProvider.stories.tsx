import { useMemo } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { useThemeControls } from "../../navigation/theme-toggle/theme-context";
import { ThemeProvider } from "./ThemeProvider";
import { createThemeStore, type ThemeAccount } from "./theme-store";
import { useThemeAccount } from "./useThemeStore";

type Save = "succeeds" | "waits" | "fails";

const saves: Record<Save, ThemeAccount["save"]> = {
  fails: () => Promise.reject(new Error("offline")),
  succeeds: async () => {},
  waits: () => new Promise(() => {}),
};
const messages = {
  error: "Your theme could not be saved.",
  idle: "Saved",
  saving: "Saving…",
};

function Panel({ store, save }: { store: ReturnType<typeof createThemeStore>; save: Save }) {
  const { mode, toggle } = useThemeControls();
  const { status, retry } = useThemeAccount(store, {
    id: "account",
    save: saves[save],
    values: { themePreferences: {} },
  });
  return (
    <div className="grid justify-items-start gap-sm">
      <Button onClick={toggle} type="button" variant="outline">
        Switch from {mode} mode
      </Button>
      <p role="status">{messages[status]}</p>
      {status === "error" && (
        <Button onClick={retry} size="sm" type="button">
          Try again
        </Button>
      )}
    </div>
  );
}

function Demo({ save }: { save: Save }) {
  // A separate key keeps the preview's own theme untouched.
  const store = useMemo(
    () => createThemeStore({ storageKey: `storybook:theme-provider:${save}`, version: 1 }),
    [save],
  );
  return (
    <ThemeProvider accent="cyan" defaultMode="light" store={store}>
      <Panel save={save} store={store} />
    </ThemeProvider>
  );
}

const meta = {
  args: { save: "succeeds" },
  component: Demo,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Theme/Provider/Theme Provider",
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Saving: Story = {
  args: { save: "waits" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Switch from/ }));
    await expect(await canvas.findByText(messages.saving)).toBeVisible();
  },
};

export const SaveError: Story = {
  args: { save: "fails" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Switch from/ }));
    await expect(await canvas.findByText(messages.error)).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Try again" })).toBeVisible();
  },
};

export const Variants: Story = {
  render: () => (
    <div className="grid gap-lg">
      <Demo save="succeeds" />
      <Demo save="fails" />
    </div>
  ),
};
