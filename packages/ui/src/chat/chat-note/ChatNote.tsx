"use client";

import type { ComponentProps, KeyboardEvent, ReactNode } from "react";
import { useId, useState } from "react";

import { Info, ShieldCheck } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";

export type ChatNoteProps = Omit<ComponentProps<"div">, "children"> & {
  /** The one-line reassurance, such as how changes are saved. */
  note: ReactNode;
  /** Longer text such as data use or sources. Adds an info button when given. */
  details?: ReactNode;
  /** Accessible name of the info button. */
  detailsLabel?: string;
};

/**
 * A short shield note under an assistant. Extra detail opens from an info button and closes
 * with the same button or Escape.
 */
export function ChatNote({
  note,
  details,
  detailsLabel = "More about this assistant",
  className,
  ...props
}: ChatNoteProps) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Escape" && open) {
      event.stopPropagation();
      setOpen(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-1", className)} data-slot="chat-note" {...props}>
      <div className="flex items-center gap-1.5 font-mono text-[0.6875rem]/4 text-muted-foreground">
        <ShieldCheck aria-hidden="true" className="shrink-0 text-primary" size={12} />
        <span>{note}</span>
        {details && (
          <Button
            aria-controls={detailsId}
            aria-expanded={open}
            aria-label={detailsLabel}
            className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground aria-expanded:bg-primary/10 aria-expanded:text-primary motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-ring"
            onClick={() => setOpen((current) => !current)}
            onKeyDown={handleKeyDown}
            type="button"
            unstyled
          >
            <Info aria-hidden="true" size={14} />
          </Button>
        )}
      </div>
      {details && open && (
        <div
          className="motion-safe:motion-slide max-w-xs text-xs leading-4 text-muted-foreground"
          data-slot="chat-note-details"
          id={detailsId}
        >
          {details}
        </div>
      )}
    </div>
  );
}
