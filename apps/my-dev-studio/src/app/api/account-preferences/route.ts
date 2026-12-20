import { z } from "zod";

import { writeAccountPreferences } from "@internal/lib/services/account-preferences";
import { sameOrigin } from "@mydevstudio/services/auth";

import { validAccountPreference } from "@/features/account/preferences/account-preferences-data";

// PATCH stays a route: the client sends it with `keepalive`, so a save finishes after the tab
// closes. Reads are server-rendered or called as an action (services/account/preferences/account-preferences-action).
const headers = { "Cache-Control": "private, no-store" };
const json = (value: unknown, status = 200) => Response.json(value, { headers, status });

const patchSchema = z.strictObject({
  accountId: z.uuid(),
  preferences: z.record(z.string(), z.json()),
});

export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Invalid origin." }, 403);
  const raw = await request.text();
  if (raw.length > 8192) return json({ error: "Preferences are too large." }, 413);
  const input = patchSchema.safeParse(
    await Promise.resolve(raw)
      .then(JSON.parse)
      .catch(() => null),
  );
  if (!input.success) return json({ error: "Invalid preferences." }, 400);
  const entries = Object.entries(input.data.preferences);
  if (
    !entries.length ||
    entries.length > 48 ||
    entries.some(([key, value]) => !validAccountPreference(key, value))
  )
    return json({ error: "Invalid preferences." }, 400);
  const result = await writeAccountPreferences(entries, input.data.accountId);
  if (result === "signin") return json({ error: "Sign in required." }, 401);
  return result === "save"
    ? json({ error: "Could not save preferences." }, 503)
    : json({ saved: true });
}
