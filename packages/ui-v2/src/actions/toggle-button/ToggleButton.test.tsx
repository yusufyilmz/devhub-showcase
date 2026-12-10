// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ToggleButton } from "./ToggleButton";

describe("ToggleButton", () => {
  afterEach(cleanup);

  it("renders a labelled aria-pressed button", () => {
    render(<ToggleButton selected>Weekly</ToggleButton>);
    expect(screen.getByRole("button", { name: "Weekly" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
  });
});
