// Leaves one Chromatic snapshot per story file: `Default`, or the first story without one.
// A build-time rewrite, so story files stay as they are and TurboSnap keeps working
// (Chromatic's `onlyStoryNames` cannot be combined with it).
export function skipExtraSnapshots(code: string) {
  const names = Array.from(code.matchAll(/^export const (\w+)/gm), (match) => match[1]);
  const kept = names.includes("Default") ? "Default" : names[0];
  const skipped = names
    .filter((name) => name !== kept)
    .map(
      (name) =>
        `${name}.parameters = { ...${name}.parameters, chromatic: { ...${name}.parameters?.chromatic, disableSnapshot: true } };`,
    );
  return [code, ...skipped].join("\n");
}
