import type { Meta, StoryObj } from "@storybook/react-vite";

import { StarterApplyForm } from "./starter-apply-form";

const meta = {
  args: {
    action: async () => "duplicate",
    pages: [
      { key: "intro", title: "Home" },
      { key: "about", title: "About" },
    ],
    requestId: "10000000-0000-4000-8000-000000000001",
  },
  component: StarterApplyForm,
  title: "Packages/Pageforge/Reference/Studio/Views/Starter Apply Form",
} satisfies Meta<typeof StarterApplyForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DuplicateHandle: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "Site name" }), "Fictional studio");
    await userEvent.type(canvas.getByRole("textbox", { name: "Site handle" }), "fixture-studio");
    await userEvent.click(canvas.getByRole("button", { name: "Create site from template" }));
    await canvas.findByRole("alert");
  },
};
