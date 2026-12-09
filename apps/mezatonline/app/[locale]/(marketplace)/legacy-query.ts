export function querySuffix(
  input: Record<string, string | string[] | undefined>,
  omit: readonly string[] = [],
) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(input)) {
    if (omit.includes(key) || value === undefined) continue;
    for (const item of Array.isArray(value) ? value : [value]) {
      if (typeof item === "string") query.append(key, item);
    }
  }
  const text = query.toString();
  return text ? `?${text}` : "";
}
