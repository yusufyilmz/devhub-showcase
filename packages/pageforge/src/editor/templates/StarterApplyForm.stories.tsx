import type { Meta, StoryObj } from "@storybook/react-vite";

import { StarterApplyForm, type StarterApplyIssue } from "./StarterApplyForm";

const meta = {
  args: {
    action: async (): Promise<StarterApplyIssue> => "duplicate",
    pages: [
      { key: "intro", title: "Home" },
      { key: "about", title: "About" },
    ],
    requestId: "10000000-0000-4000-8000-000000000001",
  },
  component: StarterApplyForm,
  id: "apps-my-dev-studio-views-pageforge-starter-apply-form",
  title: "PageForge/Templates/Starter Apply Form",
} satisfies Meta<typeof StarterApplyForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PrivateDraft: Story = {
  args: { action: async () => "capacity" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "Site name" }), "Kitchen");
    await userEvent.click(canvas.getByRole("button", { name: "Create site and manage pages" }));
    await canvas.findByRole("alert");
  },
};
export const DuplicateHandle: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "Site name" }), "Fictional studio");
    await userEvent.type(canvas.getByRole("textbox", { name: "Site handle" }), "fixture-studio");
    await userEvent.click(canvas.getByRole("button", { name: "Create site and manage pages" }));
    await canvas.findByRole("alert");
  },
};
