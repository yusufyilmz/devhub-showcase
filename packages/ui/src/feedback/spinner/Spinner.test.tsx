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

  it("defaults to primary while letting the caller set another color", () => {
    const { rerender } = render(<Spinner />);
    const spinner = screen.getByRole("status");
    expect(spinner.classList.contains("text-primary")).toBe(true);

    rerender(<Spinner className="text-muted-foreground" />);
    expect(spinner.classList.contains("text-primary")).toBe(false);
    expect(spinner.classList.contains("text-muted-foreground")).toBe(true);
  });
});
