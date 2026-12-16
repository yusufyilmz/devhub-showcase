import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { TrelloBoardDirectory } from "./TrelloBoardDirectory";

const meta = {
  args: { boards: [], createHref: "/studio/trello/new" },
  component: TrelloBoardDirectory,
  id: "trello-src-components-pages-trelloboarddirectory",
} satisfies Meta<typeof TrelloBoardDirectory>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Create board" })).toHaveAttribute(
      "href",
      "/studio/trello/new",
    );
  },
};

export const OpenBoards: Story = {
  args: {
    boardHref: (id) => `/studio/trello/boards/${id}`,
    boards: [
      {
        closed: false,
        dateLastActivity: "2026-01-02",
        desc: "Plan the next release",
        id: "release",
        name: "Release notes",
        prefs: { backgroundColor: "", permissionLevel: "private" },
        url: "",
      },
    ],
  },
};
