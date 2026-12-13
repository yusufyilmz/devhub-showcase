// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ProfileMenu } from "./ProfileMenu";

describe("ProfileMenu", () => {
  afterEach(cleanup);

  it("names the identity and lists only the items it is given", () => {
    render(
      <ProfileMenu handle="@yusufyilmz" initials="YY" name="Yusuf Yılmaz">
        <a href="/portfolio">My portfolio</a>
      </ProfileMenu>,
    );
    expect(screen.getByRole("region", { name: "Profile menu" })).toBeTruthy();
    expect(screen.getByText("@yusufyilmz")).toBeTruthy();
    expect(screen.getByRole("link", { name: "My portfolio" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Sign out" })).toBeNull();
  });

  it("keeps mobile account actions outside the scrolling destinations", () => {
    const { container } = render(
      <ProfileMenu
        footer={<button type="button">Sign out</button>}
        initials="YY"
        name="Yusuf Yılmaz"
        viewport="mobile"
      >
        <a href="/portfolio">My portfolio</a>
      </ProfileMenu>,
    );

    const body = container.querySelector("[data-slot='profile-menu-body']");
    expect(body?.contains(screen.getByRole("link", { name: "My portfolio" }))).toBe(true);
    expect(body?.contains(screen.getByRole("button", { name: "Sign out" }))).toBe(false);
  });
});
