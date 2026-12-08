"use client";

import { cn } from "cn";
import { Pencil } from "lucide-react";

import { Button } from "../../actions/button";

export type InlineEditorProps = {
  className?: string;
  currentText: string;
  onEdit?: () => void;
  state?: "read-only" | "selected";
};

export function InlineEditor({
  className,
  currentText,
  onEdit,
  state = "read-only",
}: InlineEditorProps) {
  return (
    <div
      className={cn(
        "grid w-full max-w-[440px] min-w-0 gap-sm rounded-xl border border-border bg-card p-md",
        state === "selected" && "border-primary",
        className,
      )}
      data-slot="inline-editor"
    >
      <p className="whitespace-pre-wrap text-sm wrap-anywhere">{currentText}</p>
      {state === "selected" ? (
        <Button
          className="justify-self-start"
          disabled={!onEdit}
          onClick={onEdit}
          type="button"
          variant="outline"
        >
          <Pencil aria-hidden="true" />
          Edit text
        </Button>
      ) : null}
    </div>
  );
}
