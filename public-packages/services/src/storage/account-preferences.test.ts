// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";

import { createAccountPreferenceSession } from "./account-preferences.ts";

describe("account preference session", () => {
  it("accepts changes only after the account settings load", () => {
    const session = createAccountPreferenceSession("first-app-preferences");
    expect(session.update("theme", "dark")).toBe(false);

    session.load({}, "owner");

    expect(session.update("theme", "dark")).toBe(true);
    expect(session.get("theme")).toBe("dark");
    expect(session.scope()).toBe("owner");
  });

  it("notifies only the host that uses the same event name", () => {
    const first = createAccountPreferenceSession("first-app-preferences");
    const second = createAccountPreferenceSession("second-app-preferences");
    const ownChange = vi.fn();
    const otherChange = vi.fn();
    const stopFirst = first.onChange(ownChange);
    const stopSecond = second.onChange(otherChange);
    first.load({}, "owner");

    first.update("theme", "dark");

    expect(ownChange).toHaveBeenCalledWith({ theme: "dark" });
    expect(otherChange).not.toHaveBeenCalled();
    stopFirst();
    stopSecond();
  });
});
