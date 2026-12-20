// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Typography } from "./Typography";

describe("Typography", () => {
  afterEach(cleanup);

  it("applies the role weight while exposing an independently chosen semantic heading", () => {
    render(
      <Typography as="h2" variant="h4">
        A section title
      </Typography>,
    );
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.classList.contains("font-semibold")).toBe(true);
    expect(heading.classList.contains("font-normal")).toBe(false);
  });

  it("keeps an explicit weight override and defaults code to medium monospace", () => {
    render(
      <>
        <Typography variant="code">export</Typography>
        <Typography variant="h1" weight="normal">
          Quiet title
        </Typography>
      </>,
    );
    const code = screen.getByText("export");
    expect(code.tagName).toBe("CODE");
    expect(code.classList.contains("font-mono")).toBe(true);
    expect(code.classList.contains("font-medium")).toBe(true);
    expect(screen.getByRole("heading").classList.contains("font-normal")).toBe(true);
  });

  it("adds no size, colour or weight for the inherit variant", () => {
    render(
      <Typography as="h3" className="mt-sm" variant="inherit">
        Plain
      </Typography>,
    );
    expect(screen.getByRole("heading", { level: 3 }).className).not.toMatch(/text-|font-/);
  });

  it("inherits the parent alignment unless one is passed", () => {
    render(<Typography>Inherited</Typography>);
    expect(screen.getByText("Inherited").classList.contains("text-left")).toBe(false);
  });
});
