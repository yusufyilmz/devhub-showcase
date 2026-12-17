// biome-ignore-all lint/a11y/noNoninteractiveTabindex: a scrollable code sample must be reachable by keyboard.
"use client";

import { type ComponentProps, useState } from "react";

import { Check } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";

export type CodeBlockProps = Omit<ComponentProps<"pre">, "children"> & {
  /** Source to show. Line breaks are kept as written. */
  children: string;
  /** Adds a button to copy the source to the system clipboard. */
  copyable?: boolean;
};

function CopyCodeButton({ code }: { code: string }) {
  const [status, setStatus] = useState<"idle" | "pending" | "copied" | "failed">("idle");

  async function copy() {
    if (status === "pending") return;
    setStatus("pending");
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-xs">
      <Button
        aria-disabled={status === "pending"}
        onClick={copy}
        size="sm"
        type="button"
        variant="outline"
      >
        {status === "copied" ? "Copied" : "Copy code"}
        {status === "copied" && <Check aria-hidden="true" />}
      </Button>
      <span
        className={status === "failed" ? "text-sm text-destructive-text" : "sr-only"}
        role="status"
      >
        {status === "copied" && "Copied"}
        {status === "failed" && "Could not copy code."}
      </span>
    </div>
  );
}

/** A keyboard-focusable, horizontally scrollable code sample with optional copying. */
export function CodeBlock({ children, className, copyable = false, ...props }: CodeBlockProps) {
  return (
    <section
      aria-label={props["aria-label"] || "Code sample"}
      className="grid min-w-0 gap-xs"
      data-slot="code-block-region"
    >
      <pre
        className={cn(
          "overflow-x-auto rounded-2xl bg-muted p-md font-mono text-sm leading-4.5 font-medium inset-ring inset-ring-border text-foreground shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          className,
        )}
        data-slot="code-block"
        tabIndex={0}
        {...props}
      >
        <code>{children}</code>
      </pre>
      {copyable && <CopyCodeButton code={children} key={children} />}
    </section>
  );
}
