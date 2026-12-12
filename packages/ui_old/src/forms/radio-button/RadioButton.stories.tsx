import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { RadioButton } from "./RadioButton";

function Example({ width = 560 }: { width?: number }) {
  return (
    <div style={{ maxWidth: width, padding: 24, width: "100%" }}>
      <fieldset className="grid gap-sm">
        <legend>Portfolio visibility</legend>
        <RadioButton label="Private" name="visibility" value="private" />
        <RadioButton label="Public" name="visibility" value="public" />
        <RadioButton disabled label="Unlisted" name="visibility" value="unlisted" />
      </fieldset>
    </div>
  );
}
const meta = {
  component: Example,
  tags: ["autodocs"],
  title: "UI Old/Forms/Radio Button",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Narrow: Story = { args: { width: 320 } };
export const Wide: Story = { args: { width: 960 } };

function ApprovedNativeChoices() {
  const [selected, setSelected] = useState("public");
  return (
    <fieldset className="grid max-w-[310px] justify-items-start gap-md">
      <legend>Portfolio visibility</legend>
      <RadioButton
        isChecked={selected === "public"}
        label="Public"
        name="visibility"
        onToggle={() => setSelected("public")}
        value="public"
      />
      <RadioButton
        isChecked={selected === "unlisted"}
        label="Yalnızca davet bağlantısı olan kişiler"
        name="visibility"
        onToggle={() => setSelected("unlisted")}
        value="unlisted"
      />
      <RadioButton disabled label="Password protected" name="visibility" value="password" />
    </fieldset>
  );
}

export const ApprovedStates: Story = { render: () => <ApprovedNativeChoices /> };
