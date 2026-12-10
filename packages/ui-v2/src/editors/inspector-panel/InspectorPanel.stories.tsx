import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../../actions/button";
import { Input } from "../../forms/input";
import { InspectorPanel } from "./InspectorPanel";

const meta = {
  args: { title: "Section settings" },
  component: InspectorPanel,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1344-2880",
    },
  },
  title: "UI V2/Editors/Inspector Panel",
} satisfies Meta<typeof InspectorPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

const editable = (
  <label className="grid gap-xs text-sm">
    Headline
    <Input defaultValue="Services" />
  </label>
);

export const Editing: Story = {
  args: { actions: <Button>Apply changes</Button>, fields: editable },
};
export const Invalid: Story = { args: { error: "Enter a headline.", fields: editable } };
export const ReadOnly: Story = {
  args: {
    fields: (
      <dl>
        <dt>Layout</dt>
        <dd>Two columns</dd>
      </dl>
    ),
    state: "read-only",
  },
};
export const Empty: Story = {
  args: { emptyMessage: "Select a block to see its settings.", state: "empty" },
};
