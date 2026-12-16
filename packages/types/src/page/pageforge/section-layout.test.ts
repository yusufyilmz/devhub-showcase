import { describe, expect, it } from "vitest";

import {
  pageForgeLayoutLimits as limits,
  pageForgeSectionLayoutSchema as schema,
} from "./section-layout";

const cell = (i: number) => ({
  id: `20000000-0000-4000-8000-${i.toString().padStart(12, "0")}`,
  weight: 1,
});
const page = (rows: unknown[]) => ({ rows, schemaVersion: 1 });

describe("PageForge proportional layout", () => {
  it("allows empty slots and validates every placement and cell once", () => {
    const a = cell(1);
    const b = cell(2);
    const valid = page([{ ...a, split: { axis: "columns", cells: [b, cell(3)] } }]);
    expect(schema.parse(valid)).toEqual(valid);
    expect(schema.safeParse(page([])).success).toBe(false);
    expect(
      schema.safeParse(page([a, { ...b, split: { axis: "rows", cells: [a, cell(3)] } }])).success,
    ).toBe(false);
    const placementId = cell(4).id;
    expect(
      schema.safeParse(
        page([
          { ...a, placementId },
          { ...b, placementId },
        ]),
      ).success,
    ).toBe(false);
    expect(
      schema.safeParse(
        page([{ ...a, placementId, split: { axis: "columns", cells: [b, cell(3)] } }]),
      ).success,
    ).toBe(false);
    expect(schema.safeParse(page([{ ...a, clientX: 240 }])).success).toBe(false);
    for (const weight of [0, -1, Number.POSITIVE_INFINITY, Number.NaN, 1e-8, 0.1234567])
      expect(schema.safeParse(page([{ ...a, weight }])).success).toBe(false);
  });
  it("bounds nested splits and the number of placements including empty slots", () => {
    let tree: unknown = cell(0);
    for (let i = 1; i <= limits.depth; i++)
      tree = { ...cell(2 * i), split: { axis: "rows", cells: [tree, cell(2 * i - 1)] } };
    expect(schema.safeParse(page([tree])).success).toBe(true);
    expect(
      schema.safeParse(
        page([{ ...cell(500), split: { axis: "columns", cells: [tree, cell(501)] } }]),
      ).success,
    ).toBe(false);
    const full = Array.from({ length: limits.slots }, (_, i) => cell(i + 1));
    expect(schema.safeParse(page(full)).success).toBe(true);
    expect(
      schema.safeParse(
        page([
          ...full.slice(1),
          { ...cell(0), split: { axis: "columns", cells: [cell(1), cell(500)] } },
        ]),
      ).success,
    ).toBe(false);
  });
});
