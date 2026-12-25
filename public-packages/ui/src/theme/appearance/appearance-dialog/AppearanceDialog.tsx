"use client";

import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

import { Button } from "../../../actions/button";
import { Dialog, DialogContent, DialogTrigger } from "../../../overlays/dialog";
import { Typography } from "../../../typography/typography";
import { useAppearanceText } from "../../providers/labels/appearance-config-context";
import { AppearanceOptions } from "../appearance-options/AppearanceOptions";
import { ControlledAppearanceOptions } from "../appearance-options/ControlledAppearanceOptions";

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

/** Edit a scoped appearance with a reset action and optional effect controls. */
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
  const text = useAppearanceText();
  // Full pickers own the search toolbar. Custom content and single sections have no toolbar.
  const hasToolbar =
    isValidElement<{ onReset?: () => void; section?: string }>(children) &&
    (children.type === AppearanceOptions ||
      (children.type === ControlledAppearanceOptions && !children.props.section));

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        actions={
          !hasToolbar &&
          onReset && (
            <Button onClick={onReset} size="sm" type="button" variant="outline">
              {text.reset}
            </Button>
          )
        }
        bodyClassName="min-h-0 overflow-y-auto overscroll-contain rounded-none bg-transparent p-0 pr-xs"
        className="max-h-[min(85dvh,48rem)] overflow-hidden [&>[data-slot=dialog-actions]]:shrink-0 [&>[data-slot=dialog-actions]]:justify-start"
        closeLabel={text.close}
        description={description}
        size={viewport === "compact" ? "md" : "lg"}
        title={title}
      >
        {guide && (
          <Typography as="p" className="mb-sm text-xs text-muted-foreground" variant="inherit">
            {guide}
          </Typography>
        )}
        {hasToolbar && onReset ? cloneElement(children, { onReset }) : children}
      </DialogContent>
    </Dialog>
  );
}
