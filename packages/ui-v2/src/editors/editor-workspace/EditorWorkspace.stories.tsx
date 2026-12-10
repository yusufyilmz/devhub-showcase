import { useId, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Input } from "../../forms/input";
import { EditorToolbar } from "../../layout/editor-toolbar";
import { EditorTreeItem } from "../editor-tree-item";
import { InspectorPanel } from "../inspector-panel";
import { PreviewFrame } from "../preview-frame";
import {
  EditorWorkspace,
  type EditorWorkspacePanel,
  type EditorWorkspaceProps,
} from "./EditorWorkspace";

const meta = {
  args: { panel: "outline" },
  component: EditorWorkspace,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1344-3205",
    },
  },
  title: "UI V2/Editors/Editor Workspace",
} satisfies Meta<typeof EditorWorkspace>;
export default meta;
type Story = StoryObj<typeof meta>;

function WorkspaceFixture({
  viewport,
  entry,
  initialPanel = "canvas",
}: {
  viewport: EditorWorkspaceProps["viewport"];
  entry: string;
  initialPanel?: EditorWorkspacePanel;
}) {
  const [panel, setPanel] = useState<EditorWorkspacePanel>(initialPanel);
  const [title, setTitle] = useState(entry);
  const id = useId();
  return (
    <EditorWorkspace
      canvas={
        <PreviewFrame
          address="portfolio.example/preview"
          device={viewport === "mobile" ? "phone" : "desktop"}
        >
          <p>{title}</p>
        </PreviewFrame>
      }
      inspector={
        <InspectorPanel
          fields={
            <label className="grid gap-xs" htmlFor={id}>
              Headline
              <Input id={id} onChange={(event) => setTitle(event.target.value)} value={title} />
            </label>
          }
          title="Settings"
        />
      }
      onPanelChange={setPanel}
      outline={<EditorTreeItem onSelect={() => setPanel("inspector")} selected title={entry} />}
      panel={panel}
      toolbar={<EditorToolbar pageName={entry} showPages={false} size="compact" />}
      viewport={viewport}
    />
  );
}

export const SectionDesktop: Story = {
  render: () => <WorkspaceFixture entry="Services" viewport="desktop" />,
};
export const PageTablet: Story = {
  render: () => <WorkspaceFixture entry="Home" viewport="tablet" />,
};
export const MobileOutline: Story = {
  render: () => (
    <div className="max-w-[343px]">
      <WorkspaceFixture entry="Services" initialPanel="outline" viewport="mobile" />
    </div>
  ),
};
export const MobilePreview: Story = {
  render: () => (
    <div className="max-w-[343px]">
      <WorkspaceFixture entry="Services" viewport="mobile" />
    </div>
  ),
};
export const Mobile: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit" }));
    const headline = canvas.getByRole("textbox", { name: "Headline" });
    await userEvent.clear(headline);
    await userEvent.type(headline, "Saved only in the host");
    await userEvent.click(canvas.getByRole("button", { name: /^Preview$/ }));
    await expect(canvas.getByText("Saved only in the host")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Edit" }));
    await expect(headline).toHaveValue("Saved only in the host");
  },
  render: () => (
    <div className="max-w-[343px]">
      <WorkspaceFixture entry="Services" initialPanel="inspector" viewport="mobile" />
    </div>
  ),
};
export const Empty: Story = {
  args: { empty: <p>Select an item from the catalog to get started.</p>, viewport: "mobile" },
};
