// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ProfileMenuGroup } from "./ProfileMenuGroup";

describe("ProfileMenuGroup", () => {
  afterEach(cleanup);

  it("names its items with the visible label", () => {
    render(
      <ProfileMenuGroup label="Jobs">
        <a href="/jobs">Job Hunter</a>
      </ProfileMenuGroup>,
    );
    expect(screen.getByRole("group", { name: "Jobs" })).toBeTruthy();
  });

  it("is a plain block without a label", () => {
    render(
      <ProfileMenuGroup>
        <a href="/billing">Plan and billing</a>
      </ProfileMenuGroup>,
    );
    expect(screen.queryByRole("group")).toBeNull();
  });
});
