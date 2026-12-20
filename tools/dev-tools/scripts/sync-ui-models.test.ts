import { describe, expect, it } from "vitest";

import { syncUiModels } from "./sync-ui-models.ts";

describe("standalone UI models", () => {
  it("matches the persisted theme choices and media validation", () => {
    expect(syncUiModels(true), "Run node tools/dev-tools/scripts/sync-ui-models.ts").toEqual([]);
  });
});
