"use client";

import type { ReactElement, ReactNode } from "react";

import { Button } from "../../actions/button";
import { Dialog, DialogContent, DialogTrigger } from "../../overlays/dialog";
import { Typography } from "../../typography/typography";

export type AppearanceDialogProps = {
  trigger: ReactElement;
  title: string;
  description: string;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onReset?: () => void;
  viewport?: "wide" | "compact";
  guide?: string;
};

export function AppearanceDialog({
  trigger,
  title,
  description,
  children,
  open,
  onOpenChange,
  onReset,
  viewport = "wide",
  guide,
}: AppearanceDialogProps) {
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        actions={
          onReset && (
            <Button onClick={onReset} size="sm" type="button" variant="outline">
              Reset appearance
            </Button>
          )
        }
        bodyClassName="min-h-0 overflow-y-auto overscroll-contain rounded-none bg-transparent p-0 pr-xs"
        className="max-h-[min(85dvh,48rem)] overflow-hidden [&>[data-slot=dialog-actions]]:shrink-0 [&>[data-slot=dialog-actions]]:justify-start"
        description={description}
        size={viewport === "compact" ? "sm" : "lg"}
        title={title}
      >
        {guide && (
          <Typography as="p" className="mb-sm text-xs text-muted-foreground" variant="inherit">
            {guide}
          </Typography>
        )}
        {children}
      </DialogContent>
    </Dialog>
  );
}
