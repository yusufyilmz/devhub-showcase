import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { LinesField } from "./PortfolioFields";

const meta = {
  args: { label: "Highlights", onChange: fn(), value: ["Design"] },
  component: LinesField,
  render: function Editable(args) {
    const [value, setValue] = useState(args.value);
    return (
      <LinesField
        {...args}
        onChange={(lines) => {
          setValue(lines);
          args.onChange(lines);
        }}
        value={value}
      />
    );
  },
  title: "UI/Editors/Portfolio Controls/Portfolio Fields",
} satisfies Meta<typeof LinesField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Lines: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const field = canvas.getByRole("textbox", { name: "Highlights" });
    await userEvent.type(field, "{end}{enter}Research");
    await expect(args.onChange).toHaveBeenLastCalledWith(["Design", "Research"]);
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ default: meta, Lines }} />,
};
