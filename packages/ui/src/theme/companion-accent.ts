export function companionAccentValue(value: string) {
  return value === "white" ? "var(--clr-white)" : `var(--clr-${value}-600)`;
}
