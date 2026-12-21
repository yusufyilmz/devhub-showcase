import type { Page } from "@playwright/test";

import { actionNames, respondToAction } from "./server-actions";

// Stub model calls and their allowance.
// Authentication, profile reads and draft saves still use the fixture server.
export async function mockAssistantActions(
  page: Page,
  propose: (input: { revision: number; task?: { kind: string } }) => unknown,
  free?: { remaining: number; answer: (message: string) => string },
) {
  const actions = await actionNames();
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
          return respondToAction(route, {
            enabled: false,
            freeRemaining: free.remaining,
            limit: 0,
            usage: 0,
          });
        return respondToAction(route, { enabled: true, limit: 10, usage: 0 });
      case "chatQuestionAction": {
        if (!free?.remaining) return respondToAction(route, { ok: false, reason: "limit" });
        const [{ message }] = request.postDataJSON();
        return respondToAction(route, { remaining: --free.remaining, text: free.answer(message) });
      }
      case "assistantProposeAction":
      case "chatAssistantProposeAction": {
        const [input] = request.postDataJSON();
        return respondToAction(route, { proposal: propose(input), revision: input.revision });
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
