import { mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runInNewContext } from "node:vm";

import { describe, expect, it } from "vitest";

import { audit, baselineGaps, codeFlags, componentFlags, figmaGaps, unlisted } from "./check.ts";

function makeEffectsRepo() {
  const repo = mkdtempSync(join(tmpdir(), "ui-effects-"));
  writeFileSync(
    join(repo, "repo-cli.json"),
    JSON.stringify({ checkConfigDirectory: "quality", uiSource: "library/source" }),
  );
  const dir = join(repo, "quality/ui-effects");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "component-baseline.json"), '{"overlays/popover":["motion","shadow"]}');
  writeFileSync(join(dir, "allowlist.json"), "[]");
  writeFileSync(
    join(dir, "figma-snapshot.json"),
    JSON.stringify({ fileKey: "fixture", nodes: { "713:5616": ["b", "i"] }, readOn: "2026-01-01" }),
  );
  return repo;
}

describe("scoped Figma export", () => {
  it("uses the selected project's snapshot for the comparison", () => {
    const repo = makeEffectsRepo();
    try {
      mkdirSync(join(repo, "library/source"), { recursive: true });
      expect(audit(repo).snapshot.fileKey).toBe("fixture");
    } finally {
      rmSync(repo, { force: true, recursive: true });
    }
  });

  it("also reads prefixed data files placed directly in the config directory", () => {
    const repo = makeEffectsRepo();
    try {
      mkdirSync(join(repo, "library/source"), { recursive: true });
      for (const name of ["component-baseline.json", "allowlist.json", "figma-snapshot.json"]) {
        renameSync(
          join(repo, "quality/ui-effects", name),
          join(repo, `quality/ui-effects-${name}`),
        );
      }
      expect(audit(repo).snapshot.fileKey).toBe("fixture");
    } finally {
      rmSync(repo, { force: true, recursive: true });
    }
  });

  it("follows imported menu helpers without borrowing styles from unrelated sibling files", () => {
    const repo = makeEffectsRepo();
    try {
      const src = join(repo, "library/source/overlays");
      const dir = join(src, "popover");
      mkdirSync(dir, { recursive: true });
      writeFileSync(
        join(dir, "Popover.figma.ts"),
        "// url=https://figma.com/design/test?node-id=1-3",
      );
      writeFileSync(join(dir, "Popover.tsx"), 'import { panel } from "../menu-styles";');
      writeFileSync(join(src, "menu-styles.ts"), 'export const panel = "shadow-lg transition";');
      expect(audit(repo).rows[0]?.live).not.toContain("shadow");
      writeFileSync(join(src, "menu-styles.ts"), 'export const panel = "transition";');
      writeFileSync(join(src, "unused.ts"), 'export const other = "shadow-lg";');
      expect(audit(repo).rows[0]?.live).toContain("shadow");
    } finally {
      rmSync(repo, { force: true, recursive: true });
    }
  });

  it("includes each shared template entry under its source folder alongside standalone mappings", () => {
    const repo = makeEffectsRepo();
    try {
      const src = join(repo, "library/source");
      mkdirSync(join(src, "socials/activity"), { recursive: true });
      writeFileSync(
        join(src, "Other.figma.ts"),
        "// url=https://figma.com/design/test?node-id=1-3",
      );
      const components = ["ActivityItem", "ActivityItemLoading"].map((component, index) => ({
        component,
        source: `library/source/socials/activity/${component}.tsx`,
        url: `https://figma.com/design/test?node-id=1-${index + 1}`,
      }));
      writeFileSync(
        join(src, "socials/activity/Activity.figma.batch.json"),
        JSON.stringify({ components, templateFile: "./Activity.figma.batch.ts" }),
      );
      const { nodeIds, rows } = audit(repo);
      expect(nodeIds).toEqual(["1:1", "1:2", "1:3"]);
      expect(rows.map((row) => row.component)).toContain("socials/activity:ActivityItemLoading");
    } finally {
      rmSync(repo, { force: true, recursive: true });
    }
  });

  it("checks the selected material recipe and does not infer a blur if the stylesheet is absent", () => {
    const repo = makeEffectsRepo();
    try {
      const header = join(repo, "library/source/layout/header");
      const effects = join(repo, "library/source/styles/tokens/effects");
      mkdirSync(header, { recursive: true });
      mkdirSync(effects, { recursive: true });
      writeFileSync(
        join(header, "Header.figma.ts"),
        "// url=https://figma.com/design/test?node-id=713-5616",
      );
      writeFileSync(join(header, "Header.tsx"), '<header data-material="floating" />');
      expect(audit(repo).rows[0]?.missing).toContain("backdrop-blur");
      writeFileSync(
        join(effects, "materials.css"),
        '[data-material="glass"] { backdrop-filter: blur(2px); }',
      );
      expect(audit(repo).rows[0]?.missing).toContain("backdrop-blur");
      writeFileSync(
        join(effects, "materials.css"),
        '[data-material="floating"] { backdrop-filter: blur(8px); box-shadow: inset 0 1px red; }',
      );
      expect(audit(repo).rows[0]?.missing).not.toContain("backdrop-blur");
      expect(audit(repo).rows[0]?.missing).not.toContain("inset");
    } finally {
      rmSync(repo, { force: true, recursive: true });
    }
  });

  it("reads only mapped nodes on the selected page and keeps native and prototype motion", async () => {
    const script = readFileSync(new URL("./figma-export.js", import.meta.url), "utf8");
    const nodes = [
      { animations: { OPACITY: { tracks: [] } }, id: "1:1" },
      {
        getInteractionsAsync: async () => [{ actions: [{ transition: { duration: 0.15 } }] }],
        id: "1:2",
      },
      { id: "1:3" },
      { id: "1:4" },
    ];
    const page = { findAllWithCriteria: () => nodes, loadAsync: async () => {}, type: "PAGE" };
    const figma = {
      getNodeByIdAsync: async (id: string) => {
        if (id === "1:0") return page;
        if (id === "2:1") throw new Error("Unrelated page read");
        return nodes.find((n) => n.id === id);
      },
    };
    const result = await runInNewContext(
      `${script}\nexportEffects(["1:1", "1:2", "1:3", "2:1"], "1:0")`,
      { figma },
    );
    expect(result).toEqual({
      count: 2,
      nodes: { "1:1": ["m"], "1:2": ["m"] },
      targets: ["1:1", "1:2", "1:3"],
    });
  });
});

describe("figmaGaps", () => {
  it("reports an effect the code does not have at all", () => {
    expect(figmaGaps(["g", "s:xs"], codeFlags('className="rounded-lg"'))).toEqual({
      manual: [],
      missing: ["gradient", "shadow-xs"],
      size: [],
    });
  });

  it("reports a different shadow size apart from a missing shadow", () => {
    expect(figmaGaps(["s:md"], codeFlags('className="shadow-xs"'))).toEqual({
      manual: [],
      missing: [],
      size: ["shadow-md (code: xs)"],
    });
  });

  it("asks for a manual check when only a custom shadow could cover the size", () => {
    expect(figmaGaps(["s:lg", "shader"], codeFlags("shadow-[0_0_8px_red]")).manual).toEqual([
      "shadow-lg",
      "shader",
    ]);
  });

  it("passes when every effect is present", () => {
    const code = codeFlags(
      "shadow-md backdrop-blur-xl blur-sm inset-shadow-xs bg-linear-to-b transition-colors",
    );
    expect(figmaGaps(["b", "g", "i", "l", "m", "s:md"], code)).toEqual({
      manual: [],
      missing: [],
      size: [],
    });
  });
});

describe("baselineGaps", () => {
  it("reports baseline effects missing from the current component", () => {
    expect(baselineGaps(["shadow", "ring", "glow"], componentFlags("shadow-sm"))).toEqual([
      "glow",
      "ring",
    ]);
  });
});

describe("unlisted", () => {
  const allow = [{ component: "overlays/lightbox", effect: "shadow-xl", reason: "lg maximum" }];

  it("drops allowlisted effects and keeps the rest", () => {
    expect(unlisted("overlays/lightbox", ["shadow-xl (code: lg)", "motion"], allow)).toEqual([
      "motion",
    ]);
  });

  it("does not apply an entry to another component", () => {
    expect(unlisted("overlays/dialog", ["shadow-xl"], allow)).toEqual(["shadow-xl"]);
  });
});
