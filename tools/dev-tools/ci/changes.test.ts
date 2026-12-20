import { describe, expect, it } from "vitest";

import { classifyChanges, currentDeployment, deploymentSelection } from "./changes.ts";

describe("Studio deployment selection", () => {
  it("selects only Studio for app and shared changes and skips unrelated paths", () => {
    expect(classifyChanges(["apps/my-dev-studio/package.json"])).toEqual({ studio: true });
    expect(classifyChanges(["packages/ui/src/index.ts"])).toEqual({ studio: true });
    expect(classifyChanges(["apps/storybook-app/package.json", "docs/guide.md"])).toEqual({
      studio: false,
    });
  });

  it("keeps all and studio dispatches compatible and rejects retired targets", () => {
    const select = (application: string) =>
      deploymentSelection("workflow_dispatch", { inputs: { application } }, "", ".");
    for (const app of ["all", "studio"]) expect(select(app).studio).toBe(true);
    expect(() => select("fitness")).toThrow("Unknown application");
    expect(() => currentDeployment(".", "fitness", "")).toThrow("Unknown application");
  });

  it("selects Studio when push history is missing", () => {
    expect(deploymentSelection("push", {}, "", ".").studio).toBe(true);
  });
});
