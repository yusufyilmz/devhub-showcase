import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./audit-duplicate-components.cjs", import.meta.url));

describe("Duplicate component audit CLI", () => {
  it("emits a self-contained Figma script that groups matching masters by ID", async () => {
    const source = execFileSync(process.execPath, [script], { encoding: "utf8" });
    assert.ok(source.trim(), "Expected an audit script on stdout");
    const page = {
      children: [],
      findAllWithCriteria: () => page.children,
      id: "1:1",
      loadAsync: async () => {},
      name: "Design Library",
      type: "PAGE",
    };
    page.children = ["ChatInput", "Chat Input (copy)", "Avatar"].map((name, index) => ({
      getInstancesAsync: async () => [],
      id: `2:${index}`,
      name,
      parent: page,
      type: "COMPONENT",
    }));
    const figma = {
      getNodeByIdAsync: async (id) => page.children.find((node) => node.id === id),
      root: { children: [page], name: "Fixture" },
    };
    const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor;
    const result = await new AsyncFunction("figma", source)(figma);
    assert.equal(result.activeMasters, 3);
    assert.deepEqual(
      result.candidates.map((group) => group.members.map((member) => member.id)),
      [["2:0", "2:1"]],
    );
  });
});
