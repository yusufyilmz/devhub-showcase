// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ActionGroup } from "./ActionGroup";

describe("ActionGroup", () => {
  afterEach(cleanup);

  it("groups actions with an accessible name and stacked layout", () => {
    render(
      <ActionGroup aria-label="Project actions" layout="stacked">
        <button type="button">Edit</button>
      </ActionGroup>,
    );
    const group = screen.getByRole("group", { name: "Project actions" });
    expect(group.getAttribute("data-layout")).toBe("stacked");
  });
});
