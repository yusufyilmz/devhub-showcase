import { readFile } from "node:fs/promises";

import type { Page, Route } from "@playwright/test";

// Next assigns new action IDs on each build. Stub model calls and their allowance.
// Authentication, profile reads and draft saves still use the fixture server.
export async function mockAssistantActions(
  page: Page,
  propose: (input: { revision: number; task?: { kind: string } }) => unknown,
  free?: { remaining: number; answer: (message: string) => string },
) {
  const manifest = JSON.parse(
    await readFile(".next/server/server-reference-manifest.json", "utf8"),
  );
  const actions: Record<string, { exportedName: string }> = manifest.node;
  let saves = 0;
  await page.route(/\/(studio\/chat|[^/]+\/edit)(\?.*)?$/, async (route) => {
    const request = route.request();
    const id = request.headers()["next-action"];
    if (!id) return route.continue();
    const action = actions[id]?.exportedName;
    switch (action) {
      case "assistantStatusAction":
      case "chatAssistantStatusAction":
        if (free)
          return respond(route, {
            enabled: false,
            freeRemaining: free.remaining,
            limit: 0,
            usage: 0,
          });
        return respond(route, { enabled: true, limit: 10, usage: 0 });
      case "chatQuestionAction": {
        if (!free?.remaining) return respond(route, { ok: false, reason: "limit" });
        const [{ message }] = request.postDataJSON();
        return respond(route, { remaining: --free.remaining, text: free.answer(message) });
      }
      case "assistantProposeAction":
      case "chatAssistantProposeAction": {
        const [input] = request.postDataJSON();
        return respond(route, { proposal: propose(input), revision: input.revision });
      }
      case "saveProfileAction":
      case "saveChatProfileAction":
        saves++;
    }
    await route.continue();
  });
  return {
    get saves() {
      return saves;
    },
  };
}

// An action-only Flight response leaves the current route tree intact.
function respond(route: Route, result: object) {
  return route.fulfill({
    body: `0:${JSON.stringify({ a: { ok: true, ...result } })}\n`,
    contentType: "text/x-component",
  });
}
