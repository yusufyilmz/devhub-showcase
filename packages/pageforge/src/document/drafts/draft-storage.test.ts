// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";

import { draftStorage } from "./draft-storage";

describe("draft storage", () => {
  afterEach(() => sessionStorage.clear());

  it("keeps drafts separate for each user and portfolio", () => {
    draftStorage.write(draftStorage.key("owner", "portfolio"), "first");

    expect(draftStorage.read(draftStorage.key("owner", "portfolio"))).toBe("first");
    expect(draftStorage.read(draftStorage.key("other", "portfolio"))).toBeNull();
    expect(draftStorage.read(draftStorage.key("owner", "second"))).toBeNull();
    expect(draftStorage.key("a:b", "c")).not.toBe(draftStorage.key("a", "b:c"));
  });

  it("clears every draft on sign-out and leaves other session data", () => {
    draftStorage.write(draftStorage.key("owner", "portfolio"), "first");
    draftStorage.write(draftStorage.key("other", "second"), "second");
    sessionStorage.setItem("unrelated", "kept");

    draftStorage.clear();

    expect(draftStorage.read(draftStorage.key("owner", "portfolio"))).toBeNull();
    expect(draftStorage.read(draftStorage.key("other", "second"))).toBeNull();
    expect(sessionStorage.getItem("unrelated")).toBe("kept");
  });
});
