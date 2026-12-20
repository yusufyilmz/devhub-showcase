import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");

function exportAliases(folder: string, { cssOnly = false } = {}) {
  const { name: packageName, exports } = JSON.parse(
    readFileSync(resolve(repoRoot, folder, "package.json"), "utf8"),
  ) as { name: string; exports: Record<string, string | { default?: string }> };

  return Object.entries(exports)
    .filter(([key]) => !key.includes("*"))
    .filter(([key]) => (cssOnly ? key.endsWith(".css") : !key.endsWith(".css")))
    .flatMap(([key, target]) => {
      const resolved = typeof target === "string" ? target : target?.default;

      if (!resolved) return [];
      return [
        {
          find: key === "." ? packageName : `${packageName}/${key.slice(2)}`,
          replacement: resolve(repoRoot, folder, resolved),
        },
      ];
    });
}

/** Vite aliases for workspace packages when stories or fixtures import outside apps/. */
export function getMonorepoAliases() {
  return [
    ...exportAliases("packages/config").sort((a, b) => b.find.length - a.find.length),
    ...exportAliases("public-packages/ui", { cssOnly: true }).sort(
      (a, b) => b.find.length - a.find.length,
    ),
  ];
}
