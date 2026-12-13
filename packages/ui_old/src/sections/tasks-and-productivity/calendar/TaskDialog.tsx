"use client";
import type { ReactNode } from "react";

import { Alert, AlertDescription, AlertTitle } from "../../../core/alert";
import { Spinner } from "../../../core/spinner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../overlays/dialog";

export type TaskDialogProps = {
  state: "create" | "edit" | "saving" | "error";
  title: string;
  description?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  showCloseButton?: boolean;
  children?: ReactNode;
  actions?: ReactNode;
};
export function TaskDialog({
  state,
  title,
  description,
  open,
  onOpenChange,
  showCloseButton,
  children,
  actions,
}: TaskDialogProps) {
  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent
        size="sm"
        {...(!description || state === "error" ? { "aria-describedby": undefined } : {})}
        showCloseButton={showCloseButton ?? (state === "create" || state === "edit")}
      >
        {state === "error" ? (
          <>
            <DialogTitle className="sr-only">{title}</DialogTitle>
            <Alert variant="destructive">
              <AlertTitle>{title}</AlertTitle>
              {description && <AlertDescription>{description}</AlertDescription>}
            </Alert>
          </>
        ) : (
          <DialogHeader>
            {state === "saving" && <Spinner aria-hidden="true" className="text-primary" />}
            <DialogTitle>{title}</DialogTitle>
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
        )}
        {children}
        {actions && <DialogFooter>{actions}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}
