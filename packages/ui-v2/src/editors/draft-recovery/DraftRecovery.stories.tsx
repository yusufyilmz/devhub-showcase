import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../../actions/button";
import { DraftRecovery } from "./DraftRecovery";

const meta = {
  args: { state: "saved", title: "All changes saved" },
  component: DraftRecovery,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-27791",
    },
  },
  title: "UI V2/Editors/Draft Recovery",
} satisfies Meta<typeof DraftRecovery>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Saved: Story = {};
export const Checking: Story = { args: { state: "checking", title: "Checking for a newer draft" } };
export const Ready: Story = { args: { state: "ready", title: "Draft is ready" } };
export const Pending: Story = { args: { state: "pending", title: "Unsaved changes" } };
export const Saving: Story = { args: { state: "saving", title: "Saving draft" } };
export const Failed: Story = {
  args: {
    actions: <Button variant="outline">Retry save</Button>,
    state: "failed",
    title: "Could not save your draft",
  },
};
export const Conflict: Story = {
  args: {
    actions: <Button variant="outline">Review changes</Button>,
    state: "conflict",
    title: "A newer revision exists",
  },
};
export const Recovered: Story = {
  args: {
    actions: <Button variant="outline">Restore draft</Button>,
    state: "found",
    title: "Recoverable draft found",
  },
};
