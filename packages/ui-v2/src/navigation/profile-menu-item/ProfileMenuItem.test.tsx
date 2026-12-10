// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ProfileMenuItem } from "./ProfileMenuItem";

describe("ProfileMenuItem", () => {
  afterEach(cleanup);

  it("renders a link when given an href and a disabled button otherwise", () => {
    const { unmount } = render(
      <ProfileMenuItem href="/portfolio" icon={<span>i</span>}>
        My portfolio
      </ProfileMenuItem>,
    );
    expect(screen.getByRole("link", { name: "My portfolio" }).getAttribute("href")).toBe(
      "/portfolio",
    );
    unmount();

    render(
      <ProfileMenuItem showIcon={false} state="disabled">
        Sign out
      </ProfileMenuItem>,
    );
    expect(screen.getByRole("button", { name: "Sign out" }).hasAttribute("disabled")).toBe(true);
  });

  it("drops the destination and handler of a disabled link", () => {
    const onClick = vi.fn();
    render(
      <ProfileMenuItem href="/billing" onClick={onClick} state="disabled">
        Billing
      </ProfileMenuItem>,
    );
    const link = screen.getByRole("link", { name: "Billing" });
    fireEvent.click(link);

    expect(link.hasAttribute("href")).toBe(false);
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(onClick).not.toHaveBeenCalled();
  });
});
