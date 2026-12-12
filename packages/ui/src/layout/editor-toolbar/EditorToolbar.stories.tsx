import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { ThemeScope } from "../../theme/theme-scope";
import { type EditorSaveStatus, EditorToolbar, editorSaveStatuses } from "./EditorToolbar";

const noop = () => {};

const meta = {
  args: {
    onAddPage: noop,
    onHome: noop,
    onMenu: noop,
    onPreview: noop,
    onSave: noop,
    pageName: "Olive Kitchen",
    status: "draft",
  },
  argTypes: {
    size: { control: "inline-radio", options: ["auto", "compact", "wide"] },
    status: { control: "select", options: [...editorSaveStatuses] },
  },
  component: EditorToolbar,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Layout/Editor Toolbar",
} satisfies Meta<typeof EditorToolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Compact: Story = { args: { size: "compact" } };

export const NarrowTranslatedTitle: Story = {
  args: {
    pageName: "Ressources et paramètres de publication du site",
    size: "compact",
    status: "failed",
  },
  render: (args) => (
    <div className="w-full max-w-[320px]">
      <EditorToolbar {...args} />
    </div>
  ),
};

export const Wide: Story = { args: { size: "wide" } };

export const Statuses: Story = {
  render: (args) => (
    <div className="grid gap-s">
      {editorSaveStatuses.map((status) => (
        <EditorToolbar {...args} key={status} showPages={false} status={status} />
      ))}
    </div>
  ),
};

export const WithoutPages: Story = { args: { showPages: false } };

const reviewStatuses = ["unsaved", "saving", "saved", "failed", "stale"] as const;

export const ReviewedSaveStates: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-lg">
      {(["light", "dark"] as const).map((mode) => (
        <ThemeScope
          className="grid w-full max-w-[375px] gap-md rounded-lg border p-md"
          key={mode}
          mode={mode}
        >
          <h2 className="text-lg font-semibold capitalize">Save states · {mode}</h2>
          {reviewStatuses.map((status) => (
            <EditorToolbar
              {...args}
              key={status}
              pagesLabel={`Pages · ${mode} · ${status}`}
              size="compact"
              status={status}
            />
          ))}
        </ThemeScope>
      ))}
    </div>
  ),
};

function SaveLifecycleExample(props: React.ComponentProps<typeof EditorToolbar>) {
  const [status, setStatus] = useState<EditorSaveStatus>("unsaved");

  return (
    <div className="grid w-full max-w-[375px] gap-sm">
      <EditorToolbar {...props} onSave={() => setStatus("saving")} size="compact" status={status} />
      {status === "saving" && (
        <fieldset
          aria-label="Simulated save outcomes"
          className="m-0 flex flex-wrap gap-s border-0 p-0"
        >
          <Button onClick={() => setStatus("saved")} size="sm" variant="outline">
            Succeed
          </Button>
          <Button onClick={() => setStatus("failed")} size="sm" variant="outline">
            Fail
          </Button>
        </fieldset>
      )}
      {status === "saved" && (
        <Button className="w-fit" onClick={() => setStatus("unsaved")} size="sm" variant="outline">
          Edit again
        </Button>
      )}
    </div>
  );
}

export const SaveLifecycle: Story = {
  play: async ({ canvas, userEvent }) => {
    const save = () => canvas.getByRole("button", { name: "Save page" });
    const status = canvas.getByRole("status");
    await userEvent.click(save());
    await expect(status).toHaveTextContent("Saving…");
    await expect(canvas.getByRole("button", { name: "Saving…" })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Fail" }));
    await expect(status).toHaveTextContent("Save failed");
    await userEvent.click(canvas.getByRole("button", { name: "Retry save" }));
    await expect(status).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", { name: "Succeed" }));
    await expect(status).toHaveTextContent("All changes saved");
    await expect(save()).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Edit again" }));
    await expect(status).toHaveTextContent("Unsaved changes");
    await expect(save()).toBeEnabled();
  },
  render: (args) => <SaveLifecycleExample {...args} />,
};
