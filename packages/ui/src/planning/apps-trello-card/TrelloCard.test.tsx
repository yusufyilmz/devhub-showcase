// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { TrelloCard } from "./TrelloCard";

describe("TrelloCard", () => {
  afterEach(cleanup);

  it("shows the description unless the host turns it off", () => {
    const { rerender } = render(
      <TrelloCard description="Source and status" title="Add calendar filters" />,
    );
    expect(screen.getByText("Source and status")).toBeTruthy();

    rerender(
      <TrelloCard
        description="Source and status"
        showDescription={false}
        title="Add calendar filters"
      />,
    );
    expect(screen.getByText("Add calendar filters")).toBeTruthy();
    expect(screen.queryByText("Source and status")).toBeNull();
  });
});
