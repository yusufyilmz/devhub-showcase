import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { DesignBuilder } from "./DesignBuilder";
import { journalDesign } from "./DesignBuilder.fixture";

const meta = {
  args: { ...journalDesign, save: async (_base, revision) => ({ revision: revision + 1 }) },
  component: DesignBuilder,
  id: "studio-pageforge-design-builder",
  parameters: { layout: "fullscreen", pageCanvas: true },
} satisfies Meta<typeof DesignBuilder>;
export default meta;
type Story = StoryObj<typeof meta>;

export const BoundCollection: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Summer menu")).toBeVisible();
    await userEvent.click(canvas.getByText("Saturday lunch on the terrace"));
    await expect(await canvas.findByRole("textbox", { name: "Heading" })).toBeVisible();
    await expect(canvas.getByText("Saturday lunch on the terrace")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Done" }));
    await userEvent.click(canvas.getByRole("button", { name: "Phone" }));
    await expect(canvas.getByText("Summer menu")).toBeVisible();
  },
};

export const MissingCollection: Story = {
  args: { collections: [] },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Seasonal menu")).toBeVisible();
    await userEvent.click(canvas.getByText("Check back soon"));
    await expect(await canvas.findByRole("button", { name: "Done" })).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 2, name: "Content blocks" })).toBeVisible();
    await expect(canvas.queryByText("Saturday lunch on the terrace")).toBeNull();
  },
};
