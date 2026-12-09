"use client";

import { type ReactNode, useRef, useState } from "react";

import { cn } from "cn";

import { Button } from "../../components/button";

export function CatalogFilterSheet({
  children,
  closeLabel,
  openLabel,
}: {
  children: ReactNode;
  closeLabel: string;
  openLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  function show() {
    setOpen(true);
    requestAnimationFrame(() => {
      panel.current?.querySelector<HTMLElement>("input, select")?.focus();
    });
  }

  function hide() {
    setOpen(false);
    opener.current?.focus();
  }

  return (
    <>
      <Button className="min-h-11 lg:hidden" onClick={show} ref={opener} type="button">
        {openLabel}
      </Button>
      <div
        className={cn(
          open
            ? "max-lg:fixed max-lg:inset-0 max-lg:z-40 max-lg:block max-lg:overflow-y-auto max-lg:bg-background max-lg:p-4"
            : "max-lg:hidden",
        )}
        ref={panel}
      >
        <div className="mb-3 flex justify-end lg:hidden">
          <Button onClick={hide} type="button" variant="outline">
            {closeLabel}
          </Button>
        </div>
        {children}
      </div>
    </>
  );
}
