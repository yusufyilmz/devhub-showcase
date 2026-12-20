// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CodeBlock } from "./CodeBlock";

describe("CodeBlock", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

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

    const region = screen.getByRole("region", { name: "Code sample" });
    expect(region.querySelector("pre")?.getAttribute("tabindex")).toBe("0");
  });

  it("uses each code sample's label for its region and keyboard target", () => {
    render(<CodeBlock aria-label="Install dependencies">pnpm install</CodeBlock>);
    const region = screen.getByRole("region", { name: "Install dependencies" });
    expect(region.querySelector("pre")?.getAttribute("aria-label")).toBe("Install dependencies");
  });

  it("copies the exact source and confirms success", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(<CodeBlock copyable>{"pnpm check\npnpm test"}</CodeBlock>);

    fireEvent.click(screen.getByRole("button", { name: "Copy code" }));

    expect(writeText).toHaveBeenCalledWith("pnpm check\npnpm test");
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copied"));
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
  });

  it("reports a clipboard failure and allows a retry", async () => {
    const writeText = vi
      .fn()
      .mockRejectedValueOnce(new Error("Clipboard unavailable"))
      .mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(<CodeBlock copyable>pnpm check</CodeBlock>);
    const copy = screen.getByRole("button", { name: "Copy code" });

    fireEvent.click(copy);
    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe("Could not copy code."),
    );
    fireEvent.click(copy);
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copied"));
  });
});
