import { PGlite } from "@electric-sql/pglite";

const templates = new Map<string, Promise<PGlite>>();

/**
 * Returns a fresh PGlite copy of a database that `seed` prepared once.
 *
 * The seed (schema, real migrations, fixtures) runs a single time per key; every
 * caller gets an independent `clone()` of that template, so tests stay isolated
 * without replaying the migrations. Keys must be unique per test file because the
 * `pglite` project shares module state between files in a worker.
 */
export function createPgliteFromTemplate(
  key: string,
  seed: (template: PGlite) => Promise<void>,
): Promise<PGlite> {
  let template = templates.get(key);
  if (!template) {
    template = (async () => {
      const db = new PGlite();
      await seed(db);
      return db;
    })();
    templates.set(key, template);
  }
  // clone() is typed as the PGliteInterface base; at runtime it is a PGlite instance.
  return template.then(async (db) => (await db.clone()) as PGlite);
}
