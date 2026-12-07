import type { ComponentProps } from "react";

import { cn } from "cn";

export type EventProps = Omit<ComponentProps<"div">, "title"> & {
  context?: string;
  presentation?: "chip" | "block";
  time?: string;
  title: string;
};

const base =
  "border-l-2 border-primary bg-accent rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";

/** Shared calendar event: a one-line chip or a title/time/context block. */
export function Event({
  className,
  context,
  presentation = "chip",
  time,
  title,
  ...props
}: EventProps) {
  if (presentation === "chip") {
    return (
      <div
        className={cn(
          base,
          "flex min-h-[18px] items-center gap-(--spacing-xs) px-(--spacing-s)",
          className,
        )}
        data-presentation="chip"
        data-slot="planning-event"
        {...props}
      >
        <p className="min-w-0 flex-1 truncate text-xs font-medium text-foreground">{title}</p>
      </div>
    );
  }

  return (
    <div
      className={cn(base, "flex flex-col p-(--spacing-s)", className)}
      data-presentation="block"
      data-slot="planning-event"
      {...props}
    >
      <p className="w-full truncate text-sm leading-5 font-medium text-foreground">{title}</p>
      {time ? <p className="w-full text-xs text-muted-foreground">{time}</p> : null}
      {context ? <p className="w-full text-xs text-muted-foreground">{context}</p> : null}
    </div>
  );
}
