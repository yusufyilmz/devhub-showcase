"use client";

import { type ReactNode, useRef, useState } from "react";

import { Info, ShieldCheck } from "lucide-react";

import { Popover, PopoverContent, PopoverTrigger } from "@shared/ui/popover";

import { chatWindowStyles } from "./styles";

/**
 * The one-line note under the window. `details` (data use, tips, sources) stay behind an info
 * button that opens on hover, focus or click, and stays open while the pointer is over it.
 */
export function ChatNote({
  details,
  detailsLabel,
  note,
}: {
  details?: ReactNode;
  detailsLabel: string;
  note: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = () => {
    clearTimeout(closing.current);
    setOpen(true);
  };
  const hide = () => {
    clearTimeout(closing.current);
    closing.current = setTimeout(() => setOpen(false), 150);
  };
  return (
    <div className={chatWindowStyles.note}>
      <ShieldCheck aria-hidden="true" size={14} />
      <span>{note}</span>
      {details && (
        <Popover onOpenChange={setOpen} open={open}>
          <PopoverTrigger
            aria-label={detailsLabel}
            className={chatWindowStyles.noteTrigger}
            onBlur={hide}
            onFocus={show}
            onPointerEnter={show}
            onPointerLeave={hide}
          >
            <Info aria-hidden="true" size={14} />
          </PopoverTrigger>
          <PopoverContent
            className={chatWindowStyles.noteDetails}
            onOpenAutoFocus={(event) => event.preventDefault()}
            onPointerEnter={show}
            onPointerLeave={hide}
            side="top"
            sideOffset={8}
          >
            {details}
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}
