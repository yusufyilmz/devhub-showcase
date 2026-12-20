import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { nestedExample } from "../src/utils/nested-example.figma.helpers.ts";

const missing = {
  errorObject: { type: "PROPERTY_NOT_FOUND" },
  message: "Property not found: Label#118:0",
  type: "ERROR",
};
const template = {
  id: "button",
  render: (instance) => ({
    example: {
      sections: [{ code: `<Button>${instance.getString("Label")}</Button>`, type: "CODE" }],
    },
    imports: ['import { Button } from "@mydevstudio/ui/button";'],
  }),
};
function child(parts, id = "button") {
  return {
    codeConnectId: () => id,
    executeTemplate: () => ({ example: parts }),
    getString: (name) => (name === "Label" ? "Edit" : undefined),
    type: "INSTANCE",
  };
}

describe("nested Code Connect examples", () => {
  it("uses the matching local template and instance overrides for stale property IDs", () => {
    const example = nestedExample(child([{ code: "<Button>", type: "CODE" }, missing]), template);
    assert.deepEqual(example, [
      {
        code: "<Button>Edit</Button>",
        nestedImports: ['import { Button } from "@mydevstudio/ui/button";'],
        type: "CODE",
      },
    ]);
  });
  it("preserves successful results, unrelated errors and unrecognized swaps", () => {
    for (const parts of [
      [{ code: "current", type: "CODE" }],
      [{ message: "Bad slot", type: "ERROR" }],
      [{ ...missing, message: "Property not found: Label" }],
    ]) {
      assert.equal(nestedExample(child(parts), template), parts);
    }
    const parts = [missing];
    assert.equal(nestedExample(child(parts, "other"), template), parts);
  });
});
