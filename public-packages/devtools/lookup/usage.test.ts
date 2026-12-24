import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { findSymbol, getArtifactSection, lookupRepository } from "./engine.ts";

let root: string;
function write(file: string, text: string) {
  const target = path.join(root, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
}

describe("symbol usage", () => {
  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), "lookup-usage-"));
    write("pnpm-workspace.yaml", "packages:\n  - packages/*\n  - public-packages/*\n  - apps/*\n");
    write(
      "public-packages/ui/package.json",
      JSON.stringify({
        exports: { "./badge": "./src/badge/index.ts", "./lonely": "./src/lonely/index.ts" },
        name: "@mystudio/ui",
        version: "1.0.0",
      }),
    );
    write("public-packages/ui/src/badge/index.ts", "export { Badge } from './Badge';\n");
    write("public-packages/ui/src/badge/Badge.tsx", "export const Badge = () => null;\n");
    write(
      "public-packages/ui/src/badge/Badge.stories.tsx",
      "import { Badge } from './Badge';\nexport const Default = {};\nexport const Disabled = {};\n",
    );
    write(
      "public-packages/ui/src/badge/Badge.figma.ts",
      "// url=https://www.figma.com/design/abc?node-id=1-2\nfigma.connect(Badge);\n",
    );
    write(
      "public-packages/ui/src/badge/types.ts",
      "export type BadgeProps = ComponentProps<'span'> & { tone?: string; count: number; mode?: never };\n",
    );
    write("public-packages/ui/src/badge/Badge.test.tsx", "import { Badge } from './Badge';\n");
    write("public-packages/ui/src/lonely/index.ts", "export const Lonely = 1;\n");
    write("apps/web/package.json", JSON.stringify({ name: "web" }));
    write("apps/web/src/page.tsx", "import { Badge } from '@mystudio/ui/badge';\nBadge();\n");
    write("apps/web/src/other.tsx", "import { Badge } from './local-badge';\nBadge();\n");
    write("repo-cli.json", JSON.stringify({ catalogOutputs: { "@mystudio/ui": "UI-CATALOG.md" } }));
    write("UI-CATALOG.md", "# UI\n\n| Badge | Label | @mystudio/ui/badge |\n");
    write("docs/guide.md", "# Guide\n\nUse `Badge` for status.\n");
    write(".agents/skills/ui/SKILL.md", "---\nname: ui\ndescription: ui\n---\nPrefer `Badge`.\n");
  });
  afterEach(() => fs.rmSync(root, { force: true, recursive: true }));

  it("lists own files, importers, docs, skills and catalogs", () => {
    const { response } = findSymbol("Badge", { root });
    expect(response.results[0]?.usage?.counts).toEqual({ docs: 1, skills: 1, tests: 1 });
    const id = response.results[0]?.id ?? "";
    const usage = getArtifactSection(id, { root }).response.results[0]?.usage;
    expect(usage?.storyNames).toEqual(["Default", "Disabled"]);
    expect(usage?.figmaLinks).toEqual(["https://www.figma.com/design/abc?node-id=1-2"]);
    expect(usage?.props).toEqual({
      from: ["ComponentProps<'span'>"],
      own: ["tone?: string", "count: number"],
      type: "BadgeProps",
    });
    expect(usage?.stories).toEqual(["public-packages/ui/src/badge/Badge.stories.tsx"]);
    expect(usage?.figma).toEqual(["public-packages/ui/src/badge/Badge.figma.ts"]);
    expect(usage?.tests).toEqual(["public-packages/ui/src/badge/Badge.test.tsx"]);
    expect(usage?.usedIn).toEqual({
      count: 1,
      files: ["apps/web/src/page.tsx"],
      owners: ["apps/web"],
    });
    expect(usage?.catalogs).toEqual(["UI-CATALOG.md"]);
    expect(usage?.docs).toContain("docs/guide.md");
    expect(usage?.skills).toEqual([".agents/skills/ui/SKILL.md"]);
    expect(usage?.hints).toEqual([]);
  });

  it("counts a configured catalog output as a catalog", () => {
    write("repo-cli.json", JSON.stringify({ catalogOutputs: { "@mystudio/ui": "UI-CATALOG.md" } }));
    write("UI-CATALOG.md", "# UI\n\n| `Badge` | Label | @mystudio/ui/badge |\n");
    const { response } = findSymbol("Badge", { root });
    const id = response.results[0]?.id ?? "";
    const usage = getArtifactSection(id, { root }).response.results[0]?.usage;
    expect(usage?.catalogs).toContain("UI-CATALOG.md");
  });

  it("flags docs that only mention a symbol in passing", () => {
    write("docs/guide.md", "# Guide\n\nA Badge appears here.\n");
    write(".agents/skills/ui/SKILL.md", "---\nname: ui\ndescription: ui\n---\nA Badge.\n");
    const { response } = findSymbol("Badge", { root });
    expect(response.results[0]?.usage?.hints).toEqual([
      "docs and skills mention it only in passing",
    ]);
  });

  it("keeps actionable hints without requiring an individual catalog entry for every symbol", () => {
    const { response } = findSymbol("Lonely", { root });
    expect(response.results[0]?.usage?.hints).toEqual([
      "no Storybook file",
      "no Figma Code Connect file",
      "no test mentions it",
      "not used outside its own folder",
      "not mentioned in docs or skills",
    ]);
  });

  it("keeps ids stable and adds usage to the combined search and the id view", () => {
    const combined = lookupRepository("Badge", { root }).response;
    const symbol = combined.results.find((record) => record.sources?.includes("symbol"));
    expect(symbol?.usage?.usedIn.count).toBe(1);
    const detail = getArtifactSection(symbol?.id ?? "", { root }).response;
    expect(detail.results[0]?.id).toBe(symbol?.id);
    expect(detail.results[0]?.usage?.stories).toHaveLength(1);
  });
});
