import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { TrelloBoard } from "../../types";
import { TrelloBoardDirectory } from "./TrelloBoardDirectory";

const board: TrelloBoard = {
  closed: false,
  dateLastActivity: "2026-03-19T13:00:00.000Z",
  desc: "Review upcoming work",
  id: "a".repeat(24),
  name: "Release plans",
  prefs: { backgroundColor: "", permissionLevel: "private" },
  shortLink: "Atlas100",
  url: "",
};

describe("Trello board directory", () => {
  afterEach(cleanup);
  it("shows open boards, summaries, and both trusted destinations", () => {
    const boardHref = vi.fn((id: string) => `/studio/trello/boards/${id}`);
    render(
      <TrelloBoardDirectory
        boardHref={boardHref}
        boards={[board, { ...board, closed: true, id: "hidden", name: "Archive" }]}
        createHref="/studio/trello/new"
      />,
    );
    expect(screen.queryByText("Archive")).toBeNull();
    expect(boardHref).toHaveBeenCalledExactlyOnceWith(board.id);
    expect(screen.getByText("Private")).toBeTruthy();
    expect(screen.getByText("Review upcoming work")).toBeTruthy();
    expect(screen.getByRole("time").getAttribute("datetime")).toBe(board.dateLastActivity);
    expect(
      screen.getByRole("link", { name: "Open board: Release plans" }).getAttribute("href"),
    ).toBe(`/studio/trello/boards/${board.id}`);
    expect(
      screen.getByRole("link", { name: "Open Release plans in Trello" }).getAttribute("href"),
    ).toBe("https://trello.com/b/Atlas100");
  });
  it("offers creation when all boards are closed and the host permits creation", () => {
    render(
      <TrelloBoardDirectory
        boards={[{ ...board, closed: true }]}
        createHref="/studio/trello/new"
      />,
    );
    expect(screen.getByRole("link", { name: "Create board" }).getAttribute("href")).toBe(
      "/studio/trello/new",
    );
    expect(screen.queryByText("Release plans")).toBeNull();
  });
  it("hides creation when the host supplies no safe route", () => {
    render(<TrelloBoardDirectory boards={[]} createHref="//example.test/new" />);
    expect(screen.getByText("No open boards")).toBeTruthy();
    expect(screen.queryByRole("link")).toBeNull();
  });
  it("ignores unsafe workspace and provider routes and invalid activity data", () => {
    render(
      <TrelloBoardDirectory
        boardHref={() => "/\\example.test"}
        boards={[
          {
            ...board,
            dateLastActivity: "invalid",
            shortLink: undefined,
            url: "https://trello.com.example.test/b/Board",
          },
        ]}
        createHref="/studio/trello/new"
      />,
    );
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByRole("time")).toBeNull();
  });
});
