const variantsStory = /AllVariants$|^(Variants|VariantMatrix|VariantStates|Gallery)$/;

// Leaves Chromatic the variants stories of each file. A file without one keeps `Default`, or its
// first story. A build-time rewrite, so story files stay as they are and TurboSnap keeps working
// (Chromatic's `onlyStoryNames` cannot be combined with it).
export function skipExtraSnapshots(code: string) {
  const names = Array.from(code.matchAll(/^export const (\w+)/gm), (match) => match[1]);
  const variants = names.filter((name) => variantsStory.test(name));
  const kept = variants.length > 0 ? variants : [names.includes("Default") ? "Default" : names[0]];
  const skipped = names
    .filter((name) => !kept.includes(name))
    .map(
      (name) =>
        `${name}.parameters = { ...${name}.parameters, chromatic: { ...${name}.parameters?.chromatic, disableSnapshot: true } };`,
    );
  return [code, ...skipped].join("\n");
}
