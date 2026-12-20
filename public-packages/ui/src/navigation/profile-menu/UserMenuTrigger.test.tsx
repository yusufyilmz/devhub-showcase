// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { UserMenuTrigger } from "./UserMenuTrigger";

describe("UserMenuTrigger", () => {
  afterEach(cleanup);

  it("shows the subtitle unless it is switched off", () => {
    const { unmount } = render(
      <UserMenuTrigger initials="AR" name="Alex Rivera" subtitle="Pro plan" />,
    );
    expect(screen.getByRole("button", { name: /Alex Rivera/ }).textContent).toContain("Pro plan");
    unmount();

    render(
      <UserMenuTrigger initials="AR" name="Alex Rivera" showSubtitle={false} subtitle="Pro plan" />,
    );
    expect(screen.getByRole("button", { name: /Alex Rivera/ }).textContent).not.toContain(
      "Pro plan",
    );
  });
});
