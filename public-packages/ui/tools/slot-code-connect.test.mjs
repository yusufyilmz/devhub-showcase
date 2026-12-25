import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { withTemplate } from "../src/__mocks__/nested-example.figma.helpers.ts";
import { renderLayers, slotLayers } from "../src/utils/slot.figma.helpers.ts";

function slot(children, connectedInstances = []) {
  return {
    children,
    getSlot: () => Object.assign([{ propertyName: "Items", type: "SLOT" }], { connectedInstances }),
  };
}

function item(label) {
  return {
    __containingSlotName__: "Items",
    codeConnectId: () => "child",
    executeTemplate: () => ({ example: [{ code: label, type: "CODE" }] }),
    type: "INSTANCE",
  };
}

describe("Code Connect slot previews", () => {
  it("preserves source order and quotes text without pulling in adjacent layers", () => {
    const label = 'Text <tag> {"example"} & more';
    const layers = slotLayers(
      slot([
        { ...item("outside"), __containingSlotName__: "Other" },
        item("before"),
        { __containingSlotName__: "Items", textContent: label, type: "TEXT" },
        item("after"),
      ]),
      "Items",
    );
    assert.deepEqual(
      renderLayers(layers).map((part) => part.code),
      ["before", `<p>{${JSON.stringify(label)}}</p>`, "after"],
    );
  });
  it("falls back to connected children when the slot has no marked layers", () => {
    const child = item("swap");
    assert.deepEqual(slotLayers(slot([], [child]), "Items"), [child]);
    assert.deepEqual(slotLayers(slot([]), "Items"), []);
  });
  it("uses the matching renderer, nested imports and the real child override", () => {
    const render = withTemplate({
      id: "child",
      render: (child) => ({
        example: { sections: [{ code: child.name, nestedImports: ["inner"], type: "CODE" }] },
        imports: ["outer"],
      }),
    });
    assert.deepEqual(render({ ...item("stale"), name: "Override" }), [
      { code: "Override", nestedImports: ["outer", "inner"], type: "CODE" },
    ]);
    assert.deepEqual(render({ ...item("swap"), codeConnectId: () => "different" }), [
      { code: "swap", type: "CODE" },
    ]);
  });
  it("retains unresolved swaps and errors for inspection", () => {
    const results = [
      { guid: "abc", type: "INSTANCE" },
      { message: "Unexpected", type: "ERROR" },
    ];
    const swapped = { ...item(""), executeTemplate: () => ({ example: results }) };
    assert.deepEqual(renderLayers([swapped]), results);
  });
});
