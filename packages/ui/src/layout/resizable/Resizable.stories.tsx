import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "./resizable";

function TrackExample({ vertical = false }: { vertical?: boolean }) {
  return (
    <ResizablePanelGroup
      className="h-40 max-w-md overflow-hidden rounded-lg border border-border bg-card"
      orientation={vertical ? "vertical" : "horizontal"}
    >
      <ResizablePanel className="grid place-items-center text-sm">Preview</ResizablePanel>
      <ResizableHandle appearance="track" aria-label="Resize preview" withHandle />
      <ResizablePanel className="grid place-items-center text-sm">Settings</ResizablePanel>
    </ResizablePanelGroup>
  );
}

const meta = {
  component: TrackExample,
  tags: ["autodocs"],
  title: "UI/Layout/Resizable",
} satisfies Meta<typeof TrackExample>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Track: Story = {};
export const VerticalTrack: Story = { args: { vertical: true } };
