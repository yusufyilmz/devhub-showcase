import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ProjectFacts } from "./ProjectFacts";

const meta = {
  args: {
    facts: [
      { id: "role", label: "Role", value: "Frontend" },
      { id: "scope", label: "Scope", value: "Mapping tools" },
      { id: "deliverable", label: "Deliverable", value: "Web application" },
    ],
  },
  component: ProjectFacts,
  id: "ui-old-sections-project-facts",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Sections/Portfolio And Resume/Project Facts Case Study/Project Facts",
} satisfies Meta<typeof ProjectFacts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Row: Story = {
  args: { layout: "row" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Role", { selector: "dt" })).toBeVisible();
    await expect(canvas.getByText("Frontend", { selector: "dd" })).toBeVisible();
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-[60rem]">
      <ProjectFacts {...args} />
    </div>
  ),
};

export const Stack: Story = {
  args: { layout: "stack" },
  render: (args) => (
    <div className="mx-auto w-full max-w-[20.4375rem]">
      <ProjectFacts {...args} />
    </div>
  ),
};
