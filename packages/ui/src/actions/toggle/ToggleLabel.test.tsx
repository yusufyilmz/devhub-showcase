// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Toggle } from "./Toggle";

describe("Toggle label presentation", () => {
  afterEach(cleanup);

  it("renders a labelled aria-pressed button", () => {
    render(
      <Toggle presentation="label" pressed>
        Weekly
      </Toggle>,
    );
    expect(screen.getByRole("button", { name: "Weekly" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
  });
});
