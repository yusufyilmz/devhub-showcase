// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MenuItem } from "./MenuItem";

describe("MenuItem", () => {
  afterEach(cleanup);

  it("renders a link when given an href and a disabled button otherwise", () => {
    const { unmount } = render(
      <MenuItem href="/portfolio" icon={<span>i</span>} presentation="rounded">
        My portfolio
      </MenuItem>,
    );
    expect(screen.getByRole("link", { name: "My portfolio" }).getAttribute("href")).toBe(
      "/portfolio",
    );
    unmount();

    render(
      <MenuItem presentation="rounded" showIcon={false} state="disabled">
        Sign out
      </MenuItem>,
    );
    expect(screen.getByRole("button", { name: "Sign out" }).hasAttribute("disabled")).toBe(true);
  });

  it("drops the destination and handler of a disabled link", () => {
    const onClick = vi.fn();
    render(
      <MenuItem href="/billing" onClick={onClick} presentation="rounded" state="disabled">
        Billing
      </MenuItem>,
    );
    const link = screen.getByRole("link", { name: "Billing" });
    fireEvent.click(link);

    expect(link.hasAttribute("href")).toBe(false);
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(onClick).not.toHaveBeenCalled();
  });
});
