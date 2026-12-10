// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { IconButton } from "./IconButton";

describe("IconButton", () => {
  afterEach(cleanup);

  it("requires an accessible name and keeps a native button", () => {
    render(
      <IconButton aria-label="Add project" variant="ghost">
        +
      </IconButton>,
    );
    const button = screen.getByRole("button", { name: "Add project" });
    expect(button.tagName).toBe("BUTTON");
    expect(button.getAttribute("type")).toBe("button");
  });
});
