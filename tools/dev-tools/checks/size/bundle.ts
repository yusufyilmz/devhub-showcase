import { existsSync, globSync, readFileSync, statSync } from "node:fs";

import { settings } from "../../shared/settings.ts";
import { type Build, type Check, result } from "../health/result.ts";

export function bundle(build?: Build, previous?: Check): Check {
  if (!build)
    return {
      ...result("bundle-size", [], "No build found. Build the project first."),
      baseline: previous?.baseline,
      build: previous?.build,
      status: "skipped",
    };
  const baseline = previous?.build?.id === build.id ? previous.baseline : previous?.build?.bytes;
  const delta = baseline ? ((build.bytes - baseline) * 100) / baseline : undefined;
  const note = `${build.bytes} bytes of client JS and CSS. ${delta === undefined ? "First measurement." : `${delta.toFixed(1)}% change from previous build.`}`;
  return {
    ...result(
      "bundle-size",
      delta !== undefined && delta > 10 ? ["Growth exceeded 10%"] : [],
      note,
    ),
    baseline,
    build,
  };
}

export function projectBuild() {
  const root = settings.health?.buildDirectory ?? ".next";
  if (!existsSync(`${root}/BUILD_ID`)) return;
  const files = globSync(`${root}/static/**/*.{js,css}`);
  if (!files.length) throw new Error("Missing static assets");
  return {
    bytes: files.reduce((sum, file) => sum + statSync(file).size, 0),
    id: readFileSync(`${root}/BUILD_ID`, "utf8").trim(),
  };
}
