// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Code } from "./Code";

describe("Code", () => {
  afterEach(cleanup);

  it("renders a code element by default", () => {
    render(<Code>pnpm check</Code>);

    const element = screen.getByText("pnpm check");
    expect(element.tagName).toBe("CODE");
    expect(element.getAttribute("data-type")).toBe("default");
    expect(element.getAttribute("data-size")).toBe("default");
  });

  it("renders the requested element and variant", () => {
    render(
      <Code as="span" size="sm" type="success">
        ok
      </Code>,
    );

    const element = screen.getByText("ok");
    expect(element.tagName).toBe("SPAN");
    expect(element.getAttribute("data-type")).toBe("success");
    expect(element.getAttribute("data-size")).toBe("sm");
  });
});
