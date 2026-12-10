import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { ComponentCustomizer } from "./ComponentCustomizer";

const meta = {
  args: { title: "Button settings" },
  component: ComponentCustomizer,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-12322",
    },
  },
  title: "UI V2/Editors/Component Customizer",
} satisfies Meta<typeof ComponentCustomizer>;
export default meta;
type Story = StoryObj<typeof meta>;
function Demo() {
  const [label, setLabel] = useState("Explore");
  const [disabled, setDisabled] = useState(false);
  return (
    <ComponentCustomizer
      fields={[
        { id: "label", label: "Button text", type: "text", value: label },
        { id: "disabled", label: "Disabled", type: "toggle", value: disabled },
      ]}
      onFieldChange={(id, value) => {
        if (id === "label" && typeof value === "string") setLabel(value);
        if (id === "disabled" && typeof value === "boolean") setDisabled(value);
      }}
      preview={
        <div>
          <Button disabled={disabled}>{label}</Button>
        </div>
      }
      title="Button settings"
    />
  );
}
export const ControlledFields: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole("textbox", { name: "Button text" });
    await userEvent.clear(field);
    await userEvent.type(field, "Browse");
    await userEvent.click(canvas.getByRole("switch", { name: "Disabled" }));
    await expect(canvas.getByRole("button", { name: "Browse" })).toBeDisabled();
  },
  render: () => <Demo />,
};
export const PreviewOnly: Story = {
  args: { preview: <Button>Explore</Button>, viewport: "compact" },
};
