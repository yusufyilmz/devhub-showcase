// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CollectionCard } from "./CollectionCard";

describe("CollectionCard", () => {
  afterEach(cleanup);
  it("leaves out empty slots and keeps the heading", () => {
    render(<CollectionCard title="Seasonal menu" />);
    expect(screen.getByRole("heading").textContent).toBe("Seasonal menu");
    expect(
      screen
        .getByRole("article")
        .querySelector("[data-slot=action-group], [data-slot=collection-media], [data-slot=badge]"),
    ).toBeNull();
  });
});
