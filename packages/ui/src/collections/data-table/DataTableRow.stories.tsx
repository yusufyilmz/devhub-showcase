import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { DataTableRow, type DataTableRowProps } from "./DataTableRow";

function TableRowExample({ state, ...props }: DataTableRowProps) {
  return (
    <table className="w-full border-collapse">
      {state === "header" ? (
        <thead>
          <DataTableRow {...props} state="header">
            <th className="px-sm" scope="col">
              Section
            </th>
            <th className="px-sm" scope="col">
              Status
            </th>
            <th className="px-sm" scope="col">
              Owner
            </th>
          </DataTableRow>
        </thead>
      ) : (
        <tbody>
          <DataTableRow {...props} state={state}>
            <td className="px-sm">Cover page</td>
            <td className="px-sm">In process</td>
            <td className="px-sm">Eddie Lake</td>
          </DataTableRow>
        </tbody>
      )}
    </table>
  );
}

const meta = {
  args: { state: "default" },
  argTypes: {
    state: { control: "select", options: ["default", "selected", "dragging", "header"] },
  },
  component: DataTableRow,
  parameters: { layout: "padded" },
  render: (args) => <TableRowExample {...args} />,
  tags: ["autodocs"],
  title: "UI/Collections/Data Table/Data Table Row",
} satisfies Meta<typeof DataTableRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { state: "selected" } };
export const Dragging: Story = { args: { state: "dragging" } };
export const Header: Story = { args: { state: "header" } };

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ["Default", <TableRowExample key="default" state="default" />],
        ["Selected", <TableRowExample key="selected" state="selected" />],
        ["Dragging", <TableRowExample key="dragging" state="dragging" />],
        ["Header", <TableRowExample key="header" state="header" />],
      ]}
    />
  ),
};
