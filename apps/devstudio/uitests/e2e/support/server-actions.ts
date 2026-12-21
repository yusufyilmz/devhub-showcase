import { readFile } from "node:fs/promises";

import type { Route } from "@playwright/test";

// Next assigns new action IDs on each build.
export async function actionNames(): Promise<Record<string, { exportedName: string }>> {
  const manifest = JSON.parse(
    await readFile(".next/server/server-reference-manifest.json", "utf8"),
  );
  return manifest.node;
}

// An action-only Flight response leaves the current route tree intact.
export function respondToAction(route: Route, result: object) {
  return route.fulfill({
    body: `0:${JSON.stringify({ a: { ok: true, ...result } })}\n`,
    contentType: "text/x-component",
  });
}
