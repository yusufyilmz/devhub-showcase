// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CollectionEntryCard } from "./CollectionEntryCard";

describe("CollectionEntryCard", () => {
  afterEach(cleanup);
  it("leaves out empty slots and keeps the heading", () => {
    render(<CollectionEntryCard title="Seasonal menu" />);
    expect(screen.getByRole("heading").textContent).toBe("Seasonal menu");
    expect(
      screen
        .getByRole("article")
        .querySelector("[data-slot=action-group], [data-slot=collection-media], [data-slot=badge]"),
    ).toBeNull();
  });
});
