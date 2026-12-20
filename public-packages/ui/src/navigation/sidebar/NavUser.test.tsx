// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NavUser } from "./NavUser";

describe("NavUser", () => {
  afterEach(cleanup);

  it("shows the account and opens a menu of account actions", () => {
    const onSignOut = vi.fn();
    render(
      <NavUser email="hello@example.com" initials="AL" name="Ada Lovelace">
        <button onClick={onSignOut} role="menuitem" type="button">
          Sign out
        </button>
      </NavUser>,
    );

    const trigger = screen.getByRole("button", { name: /Ada Lovelace/ });
    expect(trigger.textContent).toContain("hello@example.com");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    fireEvent.pointerDown(trigger, { button: 0, ctrlKey: false, pointerType: "mouse" });
    fireEvent.click(screen.getByRole("menuitem", { name: "Sign out" }));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });
});
