// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SidebarNavRow } from "./SidebarNavRow";

describe("SidebarNavRow", () => {
  afterEach(cleanup);

  it("renders a link that marks the current page", () => {
    render(<SidebarNavRow active href="/models" label="Models" />);

    const link = screen.getByRole("link", { name: "Models" });
    expect(link.getAttribute("href")).toBe("/models");
    expect(link.getAttribute("aria-current")).toBe("page");
  });

  it("renders a button without a link and calls onClick", () => {
    const onClick = vi.fn();
    render(<SidebarNavRow label="Settings" onClick={onClick} />);

    const button = screen.getByRole("button", { name: "Settings" });
    expect(button.getAttribute("type")).toBe("button");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
