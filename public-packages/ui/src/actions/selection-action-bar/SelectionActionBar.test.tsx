// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SelectionActionBar } from "./SelectionActionBar";

describe("SelectionActionBar", () => {
  afterEach(cleanup);

  it("announces the selection through a status region", () => {
    render(
      <SelectionActionBar
        action={<button type="button">Delete</button>}
        detail="2 selected"
        title="Projects"
      />,
    );
    expect(screen.getByRole("status").textContent).toContain("Projects");
    expect(screen.getByRole("button", { name: "Delete" })).toBeTruthy();
  });
});
