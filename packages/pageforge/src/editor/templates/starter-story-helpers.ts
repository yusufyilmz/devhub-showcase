import { pageForgeStarters } from "../../catalog/templates/templates";

/** Looks up a current starter for a story, failing loudly if the catalog changes. */
export function currentStarter(id: string) {
  const starter = pageForgeStarters.find((entry) => entry.id === id);
  if (!starter) throw new Error(`Starter ${id} is not in the catalog`);
  return starter;
}
