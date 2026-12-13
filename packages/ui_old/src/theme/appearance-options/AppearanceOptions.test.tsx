// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { AppearanceOptions } from "./AppearanceOptions";

describe("AppearanceOptions", () => {
  afterEach(cleanup);

  it("previews each gradient with the shared recipe", () => {
    render(<AppearanceOptions />);
    for (const value of ["subtle", "vivid"]) {
      const choice = screen.getByRole("button", { name: new RegExp(`gradient: ${value}`, "i") });
      expect(choice.querySelector(".appearance-sample")?.getAttribute("data-gradient")).toBe(value);
    }
  });
});
