import type { ComponentProps } from "react";

import { cn } from "cn";

export type WordmarkProps = ComponentProps<"span"> & {
  /** Short initials set in the wordmark, such as "ST". The dot is added by the component. */
  initials?: string;
  size?: "md" | "lg";
};

/** A text-only logo: initials followed by an accent dot. */
export function Wordmark({ className, initials = "ST", size = "md", ...props }: WordmarkProps) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline font-semibold tracking-tight text-foreground",
        size === "lg" ? "text-2xl" : "text-lg",
        className,
      )}
      data-size={size}
      data-slot="wordmark"
      {...props}
    >
      {initials}
      <span aria-hidden="true" className="text-primary">
        .
      </span>
    </span>
  );
}
