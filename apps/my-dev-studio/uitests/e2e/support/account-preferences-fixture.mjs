const preferences = new Map();

function readPreferences(saved, url, ownerId) {
  const filter = url.searchParams.get("user_id");
  if (filter && filter !== `eq.${ownerId}`) return [];
  const key = url.searchParams.get("key")?.replace(/^eq\./, "");
  return [...saved]
    .filter(([name]) => !key || name === key)
    .map(([name, value]) => ({ key: name, value }));
}

async function savePreferences(request, response, ownerId, saved) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  const input = JSON.parse(Buffer.concat(chunks).toString());
  const rows = Array.isArray(input) ? input : [input];
  if (rows.some((entry) => entry.user_id !== ownerId)) return response.writeHead(403).end("{}");
  for (const entry of rows) saved.set(entry.key, entry.value);
  preferences.set(ownerId, saved);
  response.writeHead(201).end(JSON.stringify(rows));
}

/** In-memory account preferences for disposable browser tests, scoped to the fake session. */
export async function accountPreferencesFixture(request, response, url, ownerId) {
  if (url.pathname !== "/rest/v1/studio_account_preferences") return false;
  if (!ownerId) {
    response.writeHead(403).end("{}");
    return true;
  }
  const saved = preferences.get(ownerId) ?? new Map();
  if (request.method === "GET") {
    const rows = readPreferences(saved, url, ownerId);
    response.end(
      JSON.stringify(request.headers.accept?.includes("object+json") ? (rows[0] ?? null) : rows),
    );
    return true;
  }
  if (request.method === "POST") {
    await savePreferences(request, response, ownerId, saved);
    return true;
  }
  response.writeHead(405).end("{}");
  return true;
}
