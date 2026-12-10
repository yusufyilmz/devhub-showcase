// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Spinner } from "./Spinner";

describe("Spinner", () => {
  afterEach(cleanup);

  it("announces the default loading label as a status", () => {
    render(<Spinner />);
    expect(screen.getByRole("status", { name: "Loading" })).toBeTruthy();
  });

  it("uses a custom label and the spin motion class", () => {
    render(<Spinner label="Saving" />);
    const spinner = screen.getByRole("status", { name: "Saving" });
    expect(spinner.classList.contains("motion-spin")).toBe(true);
  });
});
