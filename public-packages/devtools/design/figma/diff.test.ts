import { spawnSync } from "node:child_process";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { project } from "../../agents/skills/fixture.ts";

const cli = join(import.meta.dirname, "../../cli/index.ts");
const button = "10:1";
const page = "1:1";
const master = { id: button, name: "Button", type: "COMPONENT_SET" };
const variant = { children: [], id: "2:1", name: "Size=small", type: "COMPONENT" };
const box = (x: number) => ({ height: 40, width: 100, x, y: 1 });

function snapshot(version: string, children: unknown[]) {
  const document = { children, id: page, name: "Library", type: "CANVAS" };
  return { nodes: { [page]: { document } }, version };
}

function invoke(root: string, ...args: string[]) {
  return spawnSync(process.execPath, [cli, "figma", "diff", ...args], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, FIGMA_ACCESS_TOKEN: "" },
  });
}

describe("Figma release comparison", () => {
  let client: ReturnType<typeof project>;

  beforeEach(() => {
    client = project();
    client.write(
      "repo-cli.json",
      JSON.stringify({
        figma: {
          fileUrl: "https://www.figma.com/design/Example/library",
          pages: [page],
          register: "design/families.csv",
        },
      }),
    );
    client.write(
      "design/families.csv",
      [
        "record,figma_nodes,export,source,stories,tests,css,code_connect",
        "family,10:1,@client/ui/button,Button.tsx,Button.stories.tsx,Button.test.tsx,,Button.figma.ts",
      ].join("\n"),
    );
  });

  afterEach(() => client.cleanup());

  function compare(before: unknown, after: unknown, ...args: string[]) {
    const from = client.write("before.json", JSON.stringify(before));
    const to = client.write("after.json", JSON.stringify(after));
    return invoke(client.root, "--from", from, "--to", to, ...args);
  }

  it("maps nested changes using the client register and omits text values", () => {
    const make = (version: string, x: number) =>
      snapshot(version, [
        {
          ...master,
          children: [
            {
              ...variant,
              absoluteBoundingBox: box(10),
              children: [
                {
                  absoluteBoundingBox: box(x),
                  boundVariables: { fills: [{ id: version }] },
                  characters: `private ${version}`,
                  effects: [{ radius: x }],
                  id: "3:3",
                  interactions: [{ duration: x }],
                  name: "label",
                  type: "TEXT",
                },
              ],
            },
          ],
        },
      ]);
    const result = compare(make("10", 11), make("11", 12), "--json");
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).not.toContain("private");
    const report = JSON.parse(result.stdout);
    expect(report).toMatchObject({
      changes: [
        {
          code: {
            code_connect: expect.stringContaining("Button.figma.ts"),
            export: "@client/ui/button",
            source: expect.stringContaining("Button.tsx"),
            stories: expect.stringContaining("Button.stories.tsx"),
            tests: expect.stringContaining("Button.test.tsx"),
          },
          id: button,
          layers: [
            {
              fields: expect.arrayContaining([
                "boundVariables",
                "effects",
                "interactions",
                "characters",
                "position",
              ]),
              id: "3:3",
              values: {
                effects: { after: [{ radius: 12 }], before: [{ radius: 11 }] },
                position: { after: [2, 0], before: [1, 0] },
              },
            },
          ],
          status: "modified",
        },
      ],
      from: "10",
      to: "11",
    });
  });

  it("reports set-level variable modes and numeric deltas, scoped to one master", () => {
    const make = (version: string, radius: number) => ({
      nodes: {
        [button]: {
          document: {
            ...master,
            children: [{ ...variant, cornerRadius: radius, paddingLeft: 8 }],
            explicitVariableModes: { brand: version },
          },
        },
        "5:6": null,
      },
      version,
    });
    const result = compare(make("10", 8), make("11", 12), "--node", "10-1", "--json");
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout)).toMatchObject({
      changes: [
        {
          id: button,
          layers: [
            { fields: ["explicitVariableModes"], id: button },
            {
              fields: ["cornerRadius"],
              id: variant.id,
              values: { cornerRadius: { after: 12, before: 8 } },
            },
          ],
        },
      ],
      roots: [button],
    });
  });

  it("keeps local transforms stable when moving a component on a large canvas", () => {
    const make = (version: string, x: number) =>
      snapshot(version, [
        {
          ...variant,
          absoluteBoundingBox: box(x),
          children: [
            {
              absoluteBoundingBox: box(x + 0.1),
              id: "4:5",
              name: "logo",
              relativeTransform: [
                [1, 0, 0.1],
                [0, 1, 0],
              ],
              type: "VECTOR",
            },
          ],
          relativeTransform: [
            [1, 0, x],
            [0, 1, 1],
          ],
        },
      ]);
    const result = compare(make("10", 0), make("11", 10000), "--json");
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout).changes).toEqual([]);
  });

  it("ignores canvas organization, variant order and absolute movement of the whole subtree", () => {
    const make = (version: string, x: number) => {
      const children = [
        {
          ...variant,
          absoluteBoundingBox: box(x),
          children: [
            { absoluteBoundingBox: box(x + 10), id: "3:3", name: "icon", type: "RECTANGLE" },
          ],
        },
        { ...variant, id: "2:2" },
      ];
      return snapshot(version, [
        { ...master, absoluteBoundingBox: box(x), children: x ? children.reverse() : children },
        { children: [], id: "4:4", name: "QA", opacity: x, type: "FRAME" },
      ]);
    };
    const result = compare(make("10", 0), make("11", 10), "--json");
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout).changes).toEqual([]);
  });

  it("catches additions, removals, new variants and missing mappings without name matching", () => {
    const before = snapshot("10", [
      { ...master, children: [variant] },
      { ...variant, id: "4:1" },
    ]);
    const after = snapshot("11", [
      { ...master, children: [variant, { ...variant, id: "2:4" }] },
      { ...variant, id: "4:2", name: "Button" },
    ]);
    const result = compare(before, after, "--json");
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout).changes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: button,
          layers: [expect.objectContaining({ id: "2:4", status: "added" })],
        }),
        expect.objectContaining({
          id: "4:1",
          status: "removed",
          url: expect.stringContaining("version-id=10"),
        }),
        expect.objectContaining({ code: null, id: "4:2", status: "added" }),
      ]),
    );
    expect(compare(before, after).stdout).toContain("@client/ui/button");
  });

  it("fails closed on partial responses, duplicate versions and broken trees", () => {
    const before = snapshot("10", [variant]);
    for (const bad of [
      before,
      { nodes: {}, version: "11" },
      { nodes: { "8:1": before.nodes[page] }, version: "11" },
      { nodes: { [page]: null }, version: "11" },
      snapshot("11", [{ ...master }]),
      snapshot("11", [variant, variant]),
    ]) {
      const result = compare(before, bad, "--json");
      expect(result.status).not.toBe(0);
      expect(result.stdout).toBe("");
    }
  });

  it("requires a pair, rejects other files and reports missing credentials", () => {
    expect(invoke(client.root, "--from", "10").stderr).toContain("--to");
    expect(
      invoke(
        client.root,
        "--from",
        "https://figma.com/design/other/name?version-id=10",
        "--to",
        "11",
      ).stderr,
    ).toContain("file");
    expect(invoke(client.root).stderr).toContain("FIGMA_ACCESS_TOKEN");
  });
});
