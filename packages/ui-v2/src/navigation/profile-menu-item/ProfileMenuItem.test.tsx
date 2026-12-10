// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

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
});
