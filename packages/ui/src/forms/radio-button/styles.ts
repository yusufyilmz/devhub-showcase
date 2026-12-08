export const radioButtonStyles = {
  element1:
    "size-4 shrink-0 appearance-none rounded-full border border-muted-foreground checked:border-primary checked:bg-primary checked:shadow-[inset_0_0_0_2px_var(--background)] disabled:border-input forced-colors:appearance-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
} as const;

export function radioButtonClassName(...values: unknown[]): string {
  return `inline-flex max-w-full items-center gap-s text-sm wrap-anywhere ${values[0]}`;
}
