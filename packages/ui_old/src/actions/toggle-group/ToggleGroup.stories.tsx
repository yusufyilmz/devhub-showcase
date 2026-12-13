import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleGroup, ToggleGroupItem } from "./ToggleGroup";

function Example({
  width = 560,
  outline = false,
  disabled = false,
  selection = "left",
  disableRight = outline,
}: {
  width?: number;
  outline?: boolean;
  disabled?: boolean;
  disableRight?: boolean;
  selection?: "left" | "center" | "right";
}) {
  return (
    <div style={{ maxWidth: width, padding: 24, width: "100%" }}>
      <ToggleGroup
        aria-label="Alignment"
        defaultValue={selection}
        disabled={disabled}
        type="single"
        variant={outline ? "outline" : undefined}
      >
        <ToggleGroupItem aria-label="Align left" value="left">
          Left
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Align center" value="center">
          Center
        </ToggleGroupItem>
        <ToggleGroupItem aria-label="Align right" disabled={disableRight} value="right">
          Right
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
const meta = {
  component: Example,
  tags: ["autodocs"],
  title: "UI Old/Actions/Toggle Group",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true, selection: "center" } };
export const Narrow: Story = { args: { width: 320 } };
export const Wide: Story = { args: { width: 960 } };
export const Outlined: Story = { args: { outline: true, width: 260 } };

export const ApprovedStates: Story = {
  render: () => (
    <div className="grid gap-sm">
      {(["left", "center", "right"] as const).flatMap((selection) =>
        [false, true].map((disabled) => (
          <Example
            disabled={disabled}
            disableRight={false}
            key={`${selection}-${disabled}`}
            outline
            selection={selection}
          />
        )),
      )}
    </div>
  ),
};
