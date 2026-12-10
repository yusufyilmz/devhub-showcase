// biome-ignore-all lint/a11y/noNoninteractiveTabindex: a scrollable code sample must be reachable by keyboard.
import type { ComponentProps } from "react";

import { cn } from "cn";

export type CodeBlockProps = Omit<ComponentProps<"pre">, "children"> & {
  /** Source to show. Line breaks are kept as written. */
  children: string;
};

/** A multi-line block of code. The block scrolls sideways and is keyboard focusable. */
export function CodeBlock({ children, className, ...props }: CodeBlockProps) {
  return (
    <section
      aria-label="Code sample"
      className="min-w-0"
      data-slot="code-block-region"
      tabIndex={0}
    >
      <pre
        className={cn(
          "overflow-x-auto rounded-lg border border-border bg-muted p-(--spacing-md) font-mono text-sm leading-6 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          className,
        )}
        data-slot="code-block"
        {...props}
      >
        <code>{children}</code>
      </pre>
    </section>
  );
}
