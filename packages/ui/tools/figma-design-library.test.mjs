import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./figma-design-library.mjs", import.meta.url));

async function extract(...args) {
  const source = execFileSync(process.execPath, [script, ...args], { encoding: "utf8" });
  const layer = {
    animations: { OPACITY: { tracks: [{ keyframes: [{ time: 0, value: 0 }] }] } },
    boundVariables: {},
    getInteractionsAsync: async () => [{ trigger: { type: "ON_CLICK" } }],
    id: "4:4",
    name: "Layer",
    parent: { id: "3:3" },
    type: "RECTANGLE",
  };
  const component = {
    findAll: () => [layer],
    id: "3:3",
    name: "Card",
    parent: { id: "2:2", type: "FRAME" },
    type: "COMPONENT",
  };
  const page = {
    children: [{ findAllWithCriteria: () => [component], name: "Cards", type: "FRAME" }],
    findAllWithCriteria: () => [component],
    id: "1:1",
    loadAsync: async () => {},
    name: "Design Library",
    type: "PAGE",
  };
  const figma = { getNodeByIdAsync: async (id) => (id === page.id ? page : null) };
  const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor;
  return new AsyncFunction("figma", source)(figma);
}

describe("Design Library extraction", () => {
  it("reads a bounded layer range on another page without losing native motion", async () => {
    const result = await extract("--page", "1:1", "--layers", "1:1", "Cards", "3:3");
    const master = result.families[0].masters[0];
    assert.equal(master.layerCount, 2);
    assert.deepEqual(
      master.layers.map((l) => l.id),
      ["4:4"],
    );
    assert.equal(master.layers[0].animations.OPACITY.tracks[0].keyframes[0].value, 0);
    assert.equal(master.layers[0].interactions[0].trigger.type, "ON_CLICK");
    assert.ok(master.layers[0].unavailable.includes("manualKeyframeTracks"));
  });

  it("refuses a missing master instead of changing the scope", async () => {
    await assert.rejects(extract("--page", "1:1", "Cards", "9:9"), /No matching/);
  });
});
