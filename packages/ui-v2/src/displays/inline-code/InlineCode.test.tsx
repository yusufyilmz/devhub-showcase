// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { InlineCode } from "./InlineCode";

describe("InlineCode", () => {
  afterEach(cleanup);

  it("renders its text inside a code element", () => {
    render(<InlineCode>@shared/ui-v2</InlineCode>);

    expect(screen.getByText("@shared/ui-v2").tagName).toBe("CODE");
  });

  it("merges a custom class name", () => {
    render(<InlineCode className="text-sm">import</InlineCode>);

    expect(screen.getByText("import").className).toContain("text-sm");
  });
});
