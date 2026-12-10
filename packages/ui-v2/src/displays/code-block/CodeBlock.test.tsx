// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CodeBlock } from "./CodeBlock";

describe("CodeBlock", () => {
  afterEach(cleanup);

  it("keeps each line of the source in a pre and code element", () => {
    render(<CodeBlock>{"pnpm check\npnpm test"}</CodeBlock>);

    const code = screen.getByText(
      (_, el) => el?.tagName === "CODE" && !!el.textContent?.includes("pnpm test"),
    );
    expect(code.textContent).toBe("pnpm check\npnpm test");
    expect(code.parentElement?.tagName).toBe("PRE");
  });

  it("is keyboard focusable so the scrolling block can be reached", () => {
    render(<CodeBlock>{"pnpm check"}</CodeBlock>);

    expect(screen.getByRole("region", { name: "Code sample" }).getAttribute("tabindex")).toBe("0");
  });
});
