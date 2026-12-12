import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent } from "storybook/test";

import { Input } from "../input/input";
import { Label } from "./label";

const meta = { component: Label, title: "UI Old/Forms/Label" } satisfies Meta<typeof Label>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ApprovedStates: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByText("Project name", { exact: true }));
    await expect(canvas.getByRole("textbox", { name: "Project name" })).toHaveFocus();
    await expect(canvas.getByRole("textbox", { name: "Required project name" })).toBeRequired();
  },
  render: () => (
    <div className="grid max-w-[240px] gap-sm">
      <Label htmlFor="project-name">Project name</Label>
      <Input id="project-name" />
      <Label htmlFor="required-project-name" required>
        Required project name
      </Label>
      <Input id="required-project-name" required />
    </div>
  ),
};
