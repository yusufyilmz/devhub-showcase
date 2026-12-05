import { describe, expect, it } from "vitest";

import { isPlaceholderUsername } from "./username";

describe("isPlaceholderUsername", () => {
  it("flags the cv-<uuid> placeholder that new profiles start with", () => {
    expect(isPlaceholderUsername("cv-285d616c-c2cf-454d-a73c-568b313b60ed")).toBe(true);
  });

  it("keeps claimed usernames public", () => {
    expect(isPlaceholderUsername("yusufyilmz")).toBe(false);
    expect(isPlaceholderUsername("cv-engineer")).toBe(false);
  });
});
