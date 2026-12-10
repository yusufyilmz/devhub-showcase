// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Button } from "./Button";

describe("Button", () => {
  afterEach(cleanup);

  it("renders a native button with type=button by default", () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.tagName).toBe("BUTTON");
    expect(button.getAttribute("type")).toBe("button");
  });

  it("uses the press motion class only when enabled and not loading", () => {
    const { rerender } = render(<Button>Save</Button>);
    expect(screen.getByRole("button").classList.contains("motion-press")).toBe(true);

    rerender(<Button disabled>Save</Button>);
    expect(screen.getByRole("button").classList.contains("motion-press")).toBe(false);

    rerender(<Button loading>Save</Button>);
    expect(screen.getByRole("button").classList.contains("motion-press")).toBe(false);
  });

  it("keeps its label in place and shows a spinner while loading", () => {
    render(
      <Button loading loadingLabel="Saving">
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Saving" });
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.hasAttribute("disabled")).toBe(true);
    expect(screen.getByText("Save")).toBeTruthy();
    expect(screen.getByRole("status")).toBeTruthy();
  });

  it("does not fire clicks while loading", () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    screen.getByRole("button").click();
    expect(onClick).not.toHaveBeenCalled();
  });

  it("drops the decorative press class when unstyled", () => {
    render(<Button unstyled>Raw</Button>);
    const button = screen.getByRole("button");
    expect(button.classList.contains("motion-press")).toBe(false);
    expect(button.getAttribute("data-variant")).toBeNull();
  });

  it("exposes variant and size as data attributes", () => {
    render(
      <Button size="sm" variant="outline">
        Save
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button.getAttribute("data-variant")).toBe("outline");
    expect(button.getAttribute("data-size")).toBe("sm");
  });
});
