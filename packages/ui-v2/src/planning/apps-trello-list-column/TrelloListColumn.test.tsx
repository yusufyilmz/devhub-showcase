// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { TrelloListColumn } from "./TrelloListColumn";

describe("TrelloListColumn", () => {
  afterEach(cleanup);

  it("shows the list title, its count and its cards", () => {
    render(
      <TrelloListColumn count={3} title="Backlog">
        <p>Add calendar filters</p>
      </TrelloListColumn>,
    );
    expect(screen.getByRole("heading", { name: "Backlog" })).toBeTruthy();
    expect(screen.getByText("3")).toBeTruthy();
    expect(screen.getByText("Add calendar filters")).toBeTruthy();
  });

  it("hides the count badge when no count is given", () => {
    const { container } = render(<TrelloListColumn title="Done" />);
    expect(container.querySelector("[data-slot='badge']")).toBeNull();
  });
});
