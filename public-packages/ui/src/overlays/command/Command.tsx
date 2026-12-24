"use client";

import type { ComponentProps, ReactNode } from "react";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Command as CommandPrimitive } from "cmdk";
import { Search, X } from "lucide-react";

import { cn } from "../../styles/cn";
import { menuRowClass, menuSeparatorClass, menuShadow, menuShortcutClass } from "../menu-styles";
import { usePortalScope } from "../usePortalScope";
import { useReturnFocus } from "../useReturnFocus";

/** A searchable list of commands. Typing filters the items; arrow keys move and Enter selects. */
export function Command({ className, ...props }: ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground",
        menuShadow,
        className,
      )}
      data-slot="command"
      {...props}
    />
  );
}

export function CommandInput({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      className="flex items-center gap-s border-border border-b px-sm"
      data-slot="command-input-wrapper"
    >
      <Search aria-hidden className="size-4 shrink-0 text-muted-foreground" />
      <CommandPrimitive.Input
        className={cn(
          "h-10 w-full bg-transparent py-sm text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        data-slot="command-input"
        {...props}
      />
    </div>
  );
}

export function CommandList({ className, ...props }: ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      className={cn(
        "max-h-72 scroll-py-(--spacing-xs) overflow-x-hidden overflow-y-auto p-xs",
        className,
      )}
      data-slot="command-list"
      {...props}
    />
  );
}

export function CommandEmpty({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      className={cn("py-lg text-center text-sm text-muted-foreground", className)}
      data-slot="command-empty"
      {...props}
    />
  );
}

export function CommandGroup({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      className={cn(
        "overflow-hidden p-xs text-foreground [&_[cmdk-group-heading]]:px-s [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:text-xs",
        className,
      )}
      data-slot="command-group"
      {...props}
    />
  );
}

export function CommandItem({ className, ...props }: ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      className={cn(
        menuRowClass(),
        "relative cursor-default select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:text-muted-foreground data-[selected=true]:bg-muted",
        className,
      )}
      data-slot="command-item"
      {...props}
    />
  );
}

export function CommandSeparator({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    // A listbox accepts only options and groups as children, so the divider is hidden from assistive technology.
    <CommandPrimitive.Separator
      aria-hidden
      className={cn(menuSeparatorClass, className)}
      data-slot="command-separator"
      {...props}
    />
  );
}

/** Keyboard shortcut hint aligned to the end of a command item. */
export function CommandShortcut({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <span className={cn(menuShortcutClass, className)}>{children}</span>;
}

export type CommandDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Accessible name of the dialog. Visually hidden. */
  title?: string;
  /** Accessible description of the dialog. Visually hidden. */
  description?: string;
  children: ReactNode;
};

/**
 * A command palette in a modal dialog. Escape or the close button dismisses it, and Radix returns
 * focus to the element that was focused before it opened. Portal content spreads the theme scope.
 */
export function CommandDialog({
  open,
  onOpenChange,
  title = "Command palette",
  description = "Search for a command to run.",
  children,
}: CommandDialogProps) {
  const portal = usePortalScope();
  const focus = useReturnFocus();
  return (
    <DialogPrimitive.Root onOpenChange={onOpenChange} open={open}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn("fixed inset-0 z-50 bg-black/50 motion-modal-scrim", portal.className)}
          {...portal.attributes}
        />
        <DialogPrimitive.Content
          {...portal.attributes}
          {...focus}
          aria-modal="true"
          className={cn(
            "fixed top-1/4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-lg outline-none motion-modal-panel",
            portal.className,
          )}
          data-slot="command-dialog"
        >
          <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            {description}
          </DialogPrimitive.Description>
          <Command className="shadow-none [&_[data-slot=command-input-wrapper]]:pr-2">
            {children}
          </Command>
          <DialogPrimitive.Close
            aria-label="Close"
            className="absolute top-2.5 right-2 inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <X aria-hidden className="size-4" />
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
