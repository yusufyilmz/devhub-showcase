export function nameIssue(value: unknown) {
  if (typeof value !== "string" || value.length > 64 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value))
    return "Use 1–64 lowercase letters or digits separated by single hyphens.";
  return undefined;
}
function text(value: unknown, limit = Number.POSITIVE_INFINITY): value is string {
  return typeof value === "string" && value.trim().length > 0 && [...value].length <= limit;
}
export function descriptionIssue(value: unknown) {
  if (!text(value, 1024)) return "Provide a nonblank description of at most 1,024 characters.";
  return undefined;
}
function stringMap(value: unknown) {
  return (
    value instanceof Map &&
    [...value].every(([key, item]) => typeof key === "string" && typeof item === "string")
  );
}
export function fieldIssues(fields: Map<unknown, unknown>, folder: string) {
  const name = fields.get("name");
  const errors = new Map<string, string>();
  const invalid = nameIssue(name);
  if (invalid) errors.set("name", invalid);
  else if (name !== folder) errors.set("folder", "Match the name to its parent folder.");
  const description = descriptionIssue(fields.get("description"));
  if (description) errors.set("description", description);
  for (const key of ["license", "compatibility", "allowed-tools"]) {
    const limit = key === "compatibility" ? 500 : Number.POSITIVE_INFINITY;
    if (fields.has(key) && !text(fields.get(key), limit))
      errors.set(key, limit === 500 ? "Use 1–500 characters." : "Use a nonblank string.");
  }
  if (fields.has("metadata") && !stringMap(fields.get("metadata")))
    errors.set("metadata", "Use a map with string keys and string values.");
  return errors;
}
