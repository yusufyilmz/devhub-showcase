import { describe, expect, it } from "vitest";

import { environment } from "../checks/check-env.ts";
import { bundle } from "./bundle.ts";

describe("health project", () => {
  it("compares public bindings and commented example keys without values", () => {
    const result = environment(
      "  NEXT_PUBLIC_A: text,\n  MISSING: text,\n  CI: text,\nexperimental__runtimeEnv: {\n}",
      "# NEXT_PUBLIC_A=hidden",
    );
    expect(result.findings).toEqual([
      "Missing runtime binding for NEXT_PUBLIC_A",
      "Undocumented MISSING",
    ]);
  });

  it("skips absent builds and compares distinct builds against the previous size", () => {
    expect(bundle().status).toBe("skipped");
    const first = bundle({ bytes: 1000, id: "a" });
    const larger = bundle({ bytes: 1200, id: "b" }, first);
    expect(larger.status).toBe("review");
    expect(bundle({ bytes: 1200, id: "b" }, larger).status).toBe("review");
    expect(bundle({ bytes: 1210, id: "c" }, larger).status).toBe("pass");
  });
});
