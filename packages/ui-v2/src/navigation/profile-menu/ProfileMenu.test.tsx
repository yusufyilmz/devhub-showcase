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
});
