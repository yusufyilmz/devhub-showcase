import assert from "node:assert/strict";

import { describe, test } from "vitest";

import { convertV1Workspace } from "./convert-v1-workspace";
import { makeDay } from "./v1-model";
import { seed } from "./v1-seed";

describe("Fitness v1 workspace migration", () => {
  test("existing JSON migration preserves meal status, actual set logs, water and weights", () => {
    const v1 = seed();
    const d = "2026-10-19";
    v1.days[d] = makeDay(v1, d);
    v1.days[d].status["y1-breakfast"] = "done";
    v1.days[d].sets["hip-abduction-machine:0"] = {
      done: true,
      reps: 20,
      weight: 55,
    };
    v1.days[d].water = 250;
    v1.weights.push({ date: d, value: 85 });
    const next = convertV1Workspace(v1);
    assert.equal(next.tasks.find((t) => t.id === `day:${d}:y1-breakfast`)?.status, "done");
    const set = next.tasks.find((t) => t.id === `day:${d}:w1:hip-abduction-machine:set:0`)!;
    assert.equal(set.details.type === "set" && set.details.weightKg, 55);
    assert.equal(set.status, "done");
    assert.equal(next.weights[0]?.value, 85);
    assert.ok(
      next.tasks.some(
        (t) => t.id.endsWith(":extra-water") && t.details.type === "water" && t.details.ml === 250,
      ),
    );
  });
});
