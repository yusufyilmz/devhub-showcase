// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AISuggestionCard } from "./AISuggestionCard";

describe("AISuggestionCard", () => {
  afterEach(cleanup);

  it("shows the title and description and reports a press", () => {
    const onClick = vi.fn();
    render(
      <AISuggestionCard
        description="Find the right words"
        onClick={onClick}
        title="Refine my summary"
      />,
    );
    expect(screen.getByText("Find the right words")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Refine my summary/ }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
