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
        shortLink: "Release1",
        url: "",
      },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Open board: Release notes" })).toHaveAttribute(
      "href",
      "/studio/trello/boards/release",
    );
    await expect(
      canvas.getByRole("link", { name: "Open Release notes in Trello" }),
    ).toHaveAttribute("href", "https://trello.com/b/Release1");
    await expect(canvas.getByRole("time")).toHaveTextContent("2026-01-02");
  },
};

export const NoCreatePermission: Story = {
  args: { createHref: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("No open boards")).toBeVisible();
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
  },
};
