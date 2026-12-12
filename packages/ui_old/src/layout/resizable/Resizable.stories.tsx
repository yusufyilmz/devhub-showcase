import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "./resizable";

function TrackExample({ vertical = false }: { vertical?: boolean }) {
  return (
    <ResizablePanelGroup
      className="max-w-full overflow-hidden rounded-lg border border-border bg-card"
      defaultLayout={{ preview: 50, settings: 50 }}
      orientation={vertical ? "vertical" : "horizontal"}
      style={{ height: 160, width: 240 }}
    >
      <ResizablePanel className="grid place-items-center text-sm" id="preview">
        Preview
      </ResizablePanel>
      <ResizableHandle appearance="track" aria-label="Resize preview" withHandle />
      <ResizablePanel className="grid place-items-center text-sm" id="settings">
        Settings
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

const meta = {
  component: TrackExample,
  tags: ["autodocs"],
  title: "UI Old/Layout/Resizable",
} satisfies Meta<typeof TrackExample>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Track: Story = {
  play: async ({ canvas, userEvent }) => {
    const separator = canvas.getByRole("separator", { name: "Resize preview" });
    await userEvent.tab();
    await expect(separator).toHaveFocus();
  },
};
export const VerticalTrack: Story = { ...Track, args: { vertical: true } };
