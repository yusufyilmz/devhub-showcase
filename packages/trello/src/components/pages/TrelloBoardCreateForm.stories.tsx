import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import type { BoardCreationState } from "../../board-creation";
import { TrelloBoardCreateForm } from "./TrelloBoardCreateForm";

const meta = {
  args: {
    action: async (): Promise<BoardCreationState> => ({
      href: null,
      name: "Release notes",
      status: "created",
    }),
    boardsHref: "/studio/trello",
  },
  component: TrelloBoardCreateForm,
} satisfies Meta<typeof TrelloBoardCreateForm>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Created: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "Board name" }), "Release notes");
    await userEvent.click(canvas.getByRole("button", { name: "Create board" }));
    await expect(await canvas.findByRole("status")).toHaveTextContent("Board created");
  },
};
export const CreationFailed: Story = {
  args: { action: async () => ({ message: "Try again in a minute.", status: "error" }) },
  play: async ({ canvas, userEvent }) => {
    const name = canvas.getByRole("textbox", { name: "Board name" });
    await userEvent.type(name, "Release notes");
    await userEvent.click(canvas.getByRole("button", { name: "Create board" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Try again in a minute.");
    await expect(name).toHaveValue("Release notes");
  },
};
