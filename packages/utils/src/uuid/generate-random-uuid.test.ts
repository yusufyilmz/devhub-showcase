import { describe, expect, it } from "vitest";

import { generateRandomUUID } from "./generate-random-uuid";

const uuidV4 = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

describe("generateRandomUUID", () => {
  it("returns a lowercase UUID v4 string", () => {
    const id = generateRandomUUID();
    expect(id).toMatch(uuidV4);
    expect(id).toBe(id.toLowerCase());
  });
});
