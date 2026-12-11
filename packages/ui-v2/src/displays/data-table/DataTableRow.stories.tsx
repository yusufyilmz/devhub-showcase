import type { Meta, StoryObj } from "@storybook/react-vite";

import { DataTableRow } from "./DataTableRow";

const meta = {
  args: { state: "default" },
  argTypes: {
    state: { control: "select", options: ["default", "selected", "dragging", "header"] },
  },
  component: DataTableRow,
  decorators: [
    (Story) => (
      <table className="w-full border-collapse">
        <tbody>
          <Story />
        </tbody>
      </table>
    ),
  ],
  parameters: { layout: "padded" },
  render: (args) => (
    <DataTableRow {...args}>
      <td className="px-(--spacing-sm)">Cover page</td>
      <td className="px-(--spacing-sm)">In process</td>
      <td className="px-(--spacing-sm)">Eddie Lake</td>
    </DataTableRow>
  ),
  tags: ["autodocs"],
  title: "UI V2/Displays/Data Table/Data Table Row",
} satisfies Meta<typeof DataTableRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { state: "selected" } };
export const Dragging: Story = { args: { state: "dragging" } };
export const Header: Story = { args: { state: "header" } };
